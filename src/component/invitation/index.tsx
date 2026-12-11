import { BRIDE_FULLNAME, GROOM_FULLNAME } from "../../const"
import { LazyDiv } from "../lazyDiv"

export const Invitation = () => {
  return (
    <LazyDiv className="card invitation">
      <h2 className="english">Invitation</h2>

      <div className="break" />

      <div className="content">싱그러운 계절의 빛 아래</div>
      <div className="content">소중한 분들을 모시고</div>
      <div className="content">두 사람의 언약을 맺으려 합니다.</div>
      <div className="break" />
      <div className="content">함께 걸어갈 앞날의 첫 순간에</div>
      <div className="content">자리하시어 따뜻한 축복을 더해 주세요.</div>

      <div className="break" />

      <div className="name">
        {GROOM_FULLNAME} <span className="relation">&amp;</span>{" "}
        {BRIDE_FULLNAME}
      </div>
    </LazyDiv>
  )
}