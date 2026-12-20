import { ArrowUpRight, Github, Linkedin, Twitter } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../hooks/useScrollReveal';
import { useData } from '../context/DataContext';

export function TeamPage() {
  const { team } = useData();

  return (
    <>
      <PageHeader
        breadcrumb="Our Team"
        eyebrow="Leadership & Specialists"
        title="Meet the Minds Behind Innovation."
        subtitle="A tight-knit collective of engineers, AI researchers, mobile architects, and designers obsessed with building technology that moves industries forward."
        actions={
          <MagneticButton to="/careers" className="btn btn-primary">
            Join Our Team
            <ArrowUpRight size={17} />
          </MagneticButton>
        }
      />

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {team.map((member, idx) => (
              <Reveal key={member.id || member.name} delay={(idx % 3) + 1}>
                <article className="glass-card team-card">
                  <div className="team-media">
                    <MediaImage
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fallbackLabel={member.name}
                      loading="lazy"
                    />
                  </div>
                  <div className="team-body">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="team-role">{member.role}</span>
                      {member.department && <span className="tag">{member.department}</span>}
                    </div>
                    <h2 className="team-name">{member.name}</h2>
                    <p style={{ fontSize: '0.92rem' }}>{member.bio}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                      {(member.skills || []).map((skill) => (
                        <span key={skill} className="tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                    {(member.socials?.linkedin || member.socials?.github || member.socials?.twitter) && (
                      <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.5rem' }}>
                        {member.socials.linkedin && (
                          <a href={member.socials.linkedin} target="_blank" rel="noreferrer" className="social-btn" style={{ width: 34, height: 34 }} aria-label={`${member.name} on LinkedIn`}>
                            <Linkedin size={15} />
                          </a>
                        )}
                        {member.socials.github && (
                          <a href={member.socials.github} target="_blank" rel="noreferrer" className="social-btn" style={{ width: 34, height: 34 }} aria-label={`${member.name} on GitHub`}>
                            <Github size={15} />
                          </a>
                        )}
                        {member.socials.twitter && (
                          <a href={member.socials.twitter} target="_blank" rel="noreferrer" className="social-btn" style={{ width: 34, height: 34 }} aria-label={`${member.name} on Twitter`}>
                            <Twitter size={15} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
