'use client';

import Image from 'next/image';

interface Experience {
  role: string;
  organization: string;
  period: string;
  location?: string;
  skills?: string;
}

interface Education {
  school: string;
  degree: string;
  period: string;
  grade?: string;
}

interface Publication {
  year: string;
  title: string;
  journal: string;
}

interface CVSidebarProps {
  name: string;
  headline?: string;
  credentials: string;
  institution: string;
  affiliation?: string;
  location?: string;
  avatarUrl?: string;
  researchInterests: string[];
  recentPublications?: Publication[];
  experience?: Experience[];
  education?: Education[];
  email: string;
  linkedin?: string;
}

export function CVSidebar({
  name,
  headline,
  credentials,
  institution,
  affiliation,
  location,
  avatarUrl,
  researchInterests,
  recentPublications = [],
  experience = [],
  education = [],
  email,
  linkedin,
}: CVSidebarProps) {
  return (
    <div className="lg:sticky lg:top-8">
      <div className="border-t-2 border-b border-border-heavy pt-8 pb-8 bg-card">
        {/* Profile Header: Avatar, Name & Title */}
        <div className="mb-6">
          {avatarUrl && (
            <div className="mb-5 relative w-24 h-24 rounded-full overflow-hidden border-2 border-primary/20 shadow-sm">
              <Image
                src={avatarUrl}
                alt={name}
                fill
                sizes="96px"
                className="object-cover"
                priority
              />
            </div>
          )}
          <h3
            className="text-[1.5rem] leading-[1.2] mb-1"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}
          >
            {name}
          </h3>
          {headline && (
            <div
              className="text-[13px] leading-[1.4] text-primary/80 font-medium mb-2"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {headline}
            </div>
          )}
          <div
            className="text-[13px] opacity-70 mb-1"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {credentials}
          </div>
          <div
            className="text-[11px] uppercase tracking-[0.08em] opacity-60 mb-1"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {affiliation ? `${affiliation} · ` : ''}{institution}
          </div>
          {location && (
            <div
              className="text-[11px] opacity-50 flex items-center gap-1 mt-1"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span>📍 {location}</span>
            </div>
          )}
        </div>

        <div className="h-[1px] bg-rule-color opacity-15 mb-6"></div>

        {/* Top Skills / Research Focus */}
        <div className="mb-6">
          <h4
            className="text-[11px] uppercase tracking-[0.15em] mb-3 opacity-50"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Areas of Focus & Expertise
          </h4>
          <ul className="space-y-2">
            {researchInterests.map((interest, index) => (
              <li
                key={index}
                className="text-[13.5px] leading-[1.45] flex items-start gap-2"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span className="opacity-40 text-[10px] mt-1">▪</span>
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Experience Section */}
        {experience.length > 0 && (
          <>
            <div className="h-[1px] bg-rule-color opacity-15 mb-6"></div>
            <div className="mb-6">
              <h4
                className="text-[11px] uppercase tracking-[0.15em] mb-3 opacity-50"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Experience
              </h4>
              <div className="space-y-4">
                {experience.map((exp, index) => (
                  <div key={index} className="text-left">
                    <div
                      className="text-[13.5px] font-semibold leading-[1.3]"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {exp.role}
                    </div>
                    <div
                      className="text-[12px] opacity-70"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {exp.organization}
                    </div>
                    <div
                      className="text-[10.5px] opacity-50 mt-0.5"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {exp.period}
                    </div>
                    {exp.skills && (
                      <div
                        className="text-[10.5px] opacity-60 mt-1 italic"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {exp.skills}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Education Section */}
        {education.length > 0 && (
          <>
            <div className="h-[1px] bg-rule-color opacity-15 mb-6"></div>
            <div className="mb-6">
              <h4
                className="text-[11px] uppercase tracking-[0.15em] mb-3 opacity-50"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Education
              </h4>
              <div className="space-y-3">
                {education.map((edu, index) => (
                  <div key={index}>
                    <div
                      className="text-[13.5px] font-semibold leading-[1.3]"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {edu.degree}
                    </div>
                    <div
                      className="text-[12px] opacity-70"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {edu.school}
                    </div>
                    <div
                      className="text-[10.5px] opacity-50 mt-0.5"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {edu.period}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="h-[1px] bg-rule-color opacity-15 mb-6"></div>

        {/* Contact & Links */}
        <div>
          <h4
            className="text-[11px] uppercase tracking-[0.15em] mb-3 opacity-50"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Contact & Profiles
          </h4>
          <div className="space-y-2">
            <div>
              <a
                href={`mailto:${email}`}
                className="text-[12.5px] underline hover:opacity-70 transition-opacity block truncate"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                ✉ {email}
              </a>
            </div>
            {linkedin && (
              <div>
                <a
                  href={linkedin.startsWith('http') ? linkedin : `https://${linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12.5px] underline hover:opacity-70 transition-opacity block truncate text-primary/90"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  🔗 LinkedIn Profile
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
