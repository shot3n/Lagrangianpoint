import { BRIDE_FULLNAME, GROOM_FULLNAME } from "../../const"
import { LazyDiv } from "../lazyDiv"
import { MusicPlayer } from "../musicPlayer"

export const Invitation = () => {
  return (
    <LazyDiv className="card invitation">
      <h2 className="english">Invitation</h2>

      <div className="break" />

      <p className="invitation-paragraph">
        싱그러운 계절의 빛 아래 소중한 분들을 모시고
        <br />
        두 사람의 언약을 맺으려 합니다.
      </p>

      <div className="break" />

      <p className="invitation-paragraph">
        함께 걸어갈 앞날의 첫 순간에 자리하시어
        <br />
        따뜻한 축복을 더해 주세요.
      </p>

      <div className="break" />

      <div className="name">
        {GROOM_FULLNAME} <span className="relation">&amp;</span>{" "}
        {BRIDE_FULLNAME}
      </div>

      <div className="invitation-music-wrap">
        <MusicPlayer />
      </div>
    </LazyDiv>
  )
}