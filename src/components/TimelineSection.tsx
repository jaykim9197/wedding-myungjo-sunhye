import { WEDDING } from '../data/wedding';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { PhotoSlot } from './PhotoSlot';

export function TimelineSection() {
  const { timeline } = WEDDING;

  return (
    <section id="timeline" className="section-block">
      <SectionHeader
        enLabel={timeline.enLabel}
        title={timeline.title}
        subtitle={timeline.subtitle}
      />

      <Reveal variant="photo" className="timeline-cover">
        <PhotoSlot
          src={timeline.coverImage}
          alt="타임라인 커버"
          label="TIMELINE COVER PHOTO"
        />
      </Reveal>

      <div className="timeline-track">
        {timeline.items.map((item, idx) => (
          <Reveal
            key={item.id}
            variant="photo"
            delay={Math.min(idx * 60, 180)}
            className="timeline-card"
          >
            <PhotoSlot
              src={item.image}
              alt={`${item.tag} - ${item.title}`}
              label={`TIMELINE · ${item.tag}`}
              className="timeline-card-img"
            />
            <div className="timeline-card-body">
              <span className="timeline-tag">{item.tag}</span>
              <h3 className="timeline-card-title">{item.title}</h3>
              <p className="timeline-card-desc">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
