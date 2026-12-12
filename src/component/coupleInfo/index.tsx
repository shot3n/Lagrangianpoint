import { BRIDE_FULLNAME, GROOM_FULLNAME } from "../../const"
import { LazyDiv } from "../lazyDiv"

const GROOM_PORTRAIT_SRC = "/Lagrangianpoint/groom-id.png"
const BRIDE_PORTRAIT_SRC = "/Lagrangianpoint/bride-id.png"
const CARD_STICKER_SRC = "/Lagrangianpoint/stickers/couple-sticker.png"

export const CoupleInfo = () => {
  return (
    <LazyDiv className="card couple-info" style={{ opacity: 1 }}>
      <img
        src={CARD_STICKER_SRC}
        alt=""
        aria-hidden="true"
        className="card-sticker top-right"
        onError={(e) => {
          e.currentTarget.style.display = "none"
        }}
      />

      <h2 className="english">Groom &amp; Bride</h2>
      <div className="break" />

      <div className="unified-couple-card">
        <div className="couple-members">
          <div className="member-block">
            <div className="id-photo-box">
              <img
                src={GROOM_PORTRAIT_SRC}
                alt={`${GROOM_FULLNAME} 증명사진`}
              />
            </div>
            <span className="profile-role">GROOM</span>
            <strong className="profile-name">{GROOM_FULLNAME}</strong>
            <p className="profile-desc">
              언약의 식을 함께 준비한 소중한 파트너
            </p>
          </div>

          <div className="couple-divider" aria-hidden="true">
            <span>&amp;</span>
          </div>

          <div className="member-block">
            <div className="id-photo-box">
              <img
                src={BRIDE_PORTRAIT_SRC}
                alt={`${BRIDE_FULLNAME} 증명사진`}
              />
            </div>
            <span className="profile-role">BRIDE</span>
            <strong className="profile-name">{BRIDE_FULLNAME}</strong>
            <p className="profile-desc">
              따뜻한 순간을 함께 채워갈 소중한 파트너
            </p>
          </div>
        </div>
      </div>
    </LazyDiv>
  )
}