import { WEDDING } from '../data/wedding';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { PhotoSlot } from './PhotoSlot';

export function ProfileSection() {
  const { groom, bride } = WEDDING;

  return (
    <section id="profile" className="section-block section-block--tight">
      <SectionHeader enLabel="PROFILE" title="두 사람을 소개합니다." />

      <div className="profile-list">
        {/* Groom: Text left, Photo right */}
        <Reveal variant="left" className="profile-item">
          <div>
            <div className="profile-name-row">
              <span className="profile-role">신랑</span>
              <span className="profile-name">{groom.fullName}</span>
            </div>
            <p className="profile-caption">{groom.profileCaption}</p>
          </div>
          <PhotoSlot
            src={groom.profilePhoto}
            alt={`신랑 ${groom.fullName}`}
            label="GROOM PHOTO"
            className="profile-photo"
          />
        </Reveal>

        {/* Bride: Photo left, Text right */}
        <Reveal
          variant="right"
          delay={120}
          className="profile-item profile-item--reverse"
        >
          <PhotoSlot
            src={bride.profilePhoto}
            alt={`신부 ${bride.fullName}`}
            label="BRIDE PHOTO"
            className="profile-photo"
          />
          <div>
            <div className="profile-name-row">
              <span className="profile-role">신부</span>
              <span className="profile-name">{bride.fullName}</span>
            </div>
            <p className="profile-caption">{bride.profileCaption}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
