"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  ChevronDown,
  Download,
  Filter,
  LocateFixed,
  MapPin,
  Search,
  SlidersHorizontal,
  UserRound,
  X,
} from "lucide-react";
import styles from "./candidates.module.css";
import type { CandidateListItem } from "@/lib/candidate-cv";

const jobTypes = [
  "All Job Types",
  "Full-time",
  "Part-time",
  "Contract",
  "Temporary",
  "Remote",
];

type AccessState = "loading" | "allowed" | "denied" | "signed-out";

/**
 * Candidates list, visible only to verified employers.
 *
 * The list is loaded from /api/candidates, which returns 401 for anonymous
 * visitors and 403 for signed-in users who are not verified employers, so
 * no candidate details ever reach anyone else. With no candidates yet the
 * page honestly says so. Each candidate card links to the CV download
 * route, which re-checks verification before serving the file.
 */
export default function CandidatesPage() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("All Job Types");
  const [mobileFilters, setMobileFilters] = useState(false);
  const [locating, setLocating] = useState(false);
  const [candidates, setCandidates] = useState<CandidateListItem[]>([]);
  const [access, setAccess] = useState<AccessState>("loading");
  const [sort, setSort] = useState("Newest");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/candidates");
        if (cancelled) return;
        if (res.status === 401) {
          setAccess("signed-out");
          return;
        }
        if (res.status === 403) {
          setAccess("denied");
          return;
        }
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setAccess("denied");
          return;
        }
        setCandidates((data.candidates ?? []) as CandidateListItem[]);
        setAccess("allowed");
      } catch {
        if (!cancelled) setAccess("denied");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = keyword.toLowerCase();
    const list = candidates.filter((c) => {
      return (
        (!q ||
          `${c.full_name} ${c.job_type} ${c.skills.join(" ")} ${c.experience_summary}`
            .toLowerCase()
            .includes(q)) &&
        (!location || c.location.toLowerCase().includes(location.toLowerCase())) &&
        (jobType === "All Job Types" || c.job_type === jobType)
      );
    });
    return [...list].sort((a, b) => {
      if (sort === "Name A-Z") return a.full_name.localeCompare(b.full_name);
      if (sort === "Oldest")
        return (a.cv_uploaded_at ?? "").localeCompare(b.cv_uploaded_at ?? "");
      return (b.cv_uploaded_at ?? "").localeCompare(a.cv_uploaded_at ?? "");
    });
  }, [candidates, keyword, location, jobType, sort]);

  async function detectLocation() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const r = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`,
          );
          const d = await r.json();
          const a = d.address || {};
          setLocation(a.town || a.city || a.village || a.county || a.state || "");
        } catch {
          /* Location lookup is a convenience; ignore failures. */
        }
        setLocating(false);
      },
      () => setLocating(false),
    );
  }

  function initials(name: string) {
    const parts = name.trim().split(/\s+/);
    return parts.length > 1
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <nav className={styles.nav}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}>
                <BriefcaseBusiness size={22} />
              </span>
              <span className={styles.logoText}>UKJobAlert</span>
            </Link>
            <div className={styles.actions}>
              <Link href="/auth/sign-in" className={styles.signIn}>
                Sign in
              </Link>
              <Link href="/post-job" className={styles.postJob}>
                Post a Job
              </Link>
            </div>
          </nav>
        </header>
        <main>
          <section className={styles.hero}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>Candidates</h1>
              <p className={styles.heroSubtitle}>
                CVs shared by job seekers, available only to verified employers.
              </p>
              <div className={styles.searchBox}>
                <div className={styles.searchField}>
                  <Search size={18} className={styles.searchIcon} />
                  <input
                    className={styles.searchInput}
                    type="text"
                    placeholder="Search by name or skill"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                  />
                </div>
                <div className={styles.searchField}>
                  <MapPin size={18} className={styles.searchIcon} />
                  <input
                    className={styles.searchInput}
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={detectLocation}
                    aria-label="Use my location"
                    style={{ background: "none", border: "none", cursor: "pointer" }}
                  >
                    <LocateFixed size={16} />
                  </button>
                </div>
                <button className={styles.searchBtn} type="button">
                  <Search size={16} /> Search
                </button>
              </div>
            </div>
          </section>

          <div className={styles.content}>
            <button
              type="button"
              className={styles.mobileFilters}
              onClick={() => setMobileFilters(!mobileFilters)}
            >
              <SlidersHorizontal size={18} />
              {mobileFilters ? "Hide Filters" : "Show Filters"}
            </button>
            <div className={styles.layout}>
              <aside className={styles.filters}>
                <div className={styles.filterGroup}>
                  <h3 className={styles.filterTitle}>
                    <Filter size={16} /> Job Type
                  </h3>
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setJobType(type)}
                      className={`${styles.filterItem} ${jobType === type ? styles.selected : ""}`}
                    >
                      {type}
                      <span className={styles.filterCount}>
                        {type === "All Job Types"
                          ? candidates.length
                          : candidates.filter((c) => c.job_type === type).length}
                      </span>
                    </button>
                  ))}
                </div>
              </aside>

              <section className={styles.results}>
                {access === "loading" && (
                  <p style={{ color: "#6b7280" }}>Loading candidates…</p>
                )}
                {access === "signed-out" && (
                  <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 24, background: "#fff" }}>
                    <h2 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 800, color: "#111827" }}>
                      Sign in to view candidates
                    </h2>
                    <p style={{ margin: "0 0 16px", color: "#6b7280", lineHeight: 1.6 }}>
                      Candidate CVs are only visible to verified employers.
                      Sign in with your employer account, or get verified first.
                    </p>
                    <p style={{ margin: 0, display: "flex", gap: 16, flexWrap: "wrap" }}>
                      <Link href="/auth/sign-in" style={{ color: "#C8102E", fontWeight: 700 }}>
                        Sign in →
                      </Link>
                      <Link href="/employer/verification" style={{ color: "#C8102E", fontWeight: 700 }}>
                        Get verified as an employer →
                      </Link>
                    </p>
                  </div>
                )}
                {access === "denied" && (
                  <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 24, background: "#fff" }}>
                    <h2 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 800, color: "#111827" }}>
                      Candidates are only visible to verified employers
                    </h2>
                    <p style={{ margin: "0 0 16px", color: "#6b7280", lineHeight: 1.6 }}>
                      Complete employer verification to view candidate CVs.
                      If you are a job seeker, you can upload your CV from your account.
                    </p>
                    <p style={{ margin: 0, display: "flex", gap: 16, flexWrap: "wrap" }}>
                      <Link href="/employer/verification" style={{ color: "#C8102E", fontWeight: 700 }}>
                        Get verified as an employer →
                      </Link>
                      <Link href="/account/cv" style={{ color: "#C8102E", fontWeight: 700 }}>
                        Upload your CV →
                      </Link>
                    </p>
                  </div>
                )}
                {access === "allowed" && (
                  <>
                    <div className={styles.resultHead}>
                      <p className={styles.count}>
                        {filtered.length} {filtered.length === 1 ? "candidate" : "candidates"} found
                      </p>
                      <div className={styles.sortRow}>
                        <label htmlFor="sort" className={styles.sortLabel}>
                          Sort by
                        </label>
                        <div className={styles.selectWrap}>
                          <select
                            id="sort"
                            className={styles.sortSelect}
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                          >
                            <option>Newest</option>
                            <option>Oldest</option>
                            <option>Name A-Z</option>
                          </select>
                          <ChevronDown size={16} className={styles.chevronIcon} />
                        </div>
                      </div>
                    </div>
                    {filtered.length === 0 ? (
                      <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 24, background: "#fff" }}>
                        <h2 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 800, color: "#111827" }}>
                          No candidates yet
                        </h2>
                        <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.6 }}>
                          No job seekers have uploaded a CV yet. Check back soon.
                        </p>
                      </div>
                    ) : (
                      <div className={styles.grid}>
                        {filtered.map((c) => (
                          <article key={c.id} className={styles.card}>
                            <div className={styles.avatar}>{initials(c.full_name)}</div>
                            <div className={styles.cardBody}>
                              <div className={styles.info}>
                                <h3 className={styles.name}>{c.full_name}</h3>
                                <p className={styles.role}>{c.job_type}</p>
                                <div className={styles.meta}>
                                  <span className={styles.metaItem}>
                                    <MapPin size={14} /> {c.location || "Location not given"}
                                  </span>
                                  <span className={styles.metaItem}>
                                    <UserRound size={14} /> {c.job_type}
                                  </span>
                                </div>
                                {c.experience_summary && (
                                  <p style={{ margin: "8px 0 0", color: "#4b5563", fontSize: 14, lineHeight: 1.6 }}>
                                    {c.experience_summary}
                                  </p>
                                )}
                                <div className={styles.skills}>
                                  {c.skills.map((skill) => (
                                    <span key={skill} className={styles.skill}>
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className={styles.cardAction}>
                                <a
                                  href={`/api/candidates/${c.id}/cv`}
                                  className={styles.profileBtn}
                                  download
                                >
                                  <Download size={15} /> Download CV
                                </a>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
