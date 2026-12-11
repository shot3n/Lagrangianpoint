import { useEffect, useState } from "react"
import { LazyDiv } from "../lazyDiv"
import { Button } from "../button"
import { Modal } from "../modal"
import { GALLERY_IMAGES } from "../../images"

export const Gallery = () => {
  const modalState = useState(false)
  const [selectedIdx, setSelectedIdx] = useState(0)

  useEffect(() => {
    GALLERY_IMAGES.forEach((image) => {
      const img = new Image()
      img.src = image
    })
  }, [])

  const mainImage = GALLERY_IMAGES[selectedIdx] ?? GALLERY_IMAGES[0]

  return (
    <>
      <LazyDiv className="card gallery">
        <h2 className="english">Gallery</h2>

        <div className="gallery-collage">
          {/* 상단 메인 컷 1장 */}
          <div
            className="gallery-main-frame"
            onClick={() => modalState[1](true)}
            role="button"
            tabIndex={0}
            aria-label="대표 사진 크게 보기"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                modalState[1](true)
              }
            }}
          >
            <img
              src={mainImage}
              alt={`웨딩 갤러리 메인 ${selectedIdx + 1}`}
              draggable={false}
            />
            <span className="gallery-counter">
              {selectedIdx + 1} / {GALLERY_IMAGES.length}
            </span>
          </div>

          {/* 하단 서브 컷 그리드 */}
          {GALLERY_IMAGES.length > 1 && (
            <div className="gallery-sub-grid">
              {GALLERY_IMAGES.map((image, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`gallery-sub-item${
                    idx === selectedIdx ? " active" : ""
                  }`}
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`${idx + 1}번 사진 선택`}
                >
                  <img
                    src={image}
                    alt={`갤러리 썸네일 ${idx + 1}`}
                    draggable={false}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="break" />

        <Button onClick={() => modalState[1](true)}>사진 전체보기</Button>
      </LazyDiv>

      {/* 사진 전체보기 모달 */}
      <Modal
        modalState={modalState}
        className="all-photo-modal"
        closeOnClickBackground={true}
      >
        <div className="header">
          <div className="title">사진 전체보기</div>
        </div>

        <div className="content">
          <div className="photo-list">
            {GALLERY_IMAGES.map((image, idx) => (
              <img
                key={idx}
                src={image}
                alt={`전체보기 ${idx + 1}`}
                draggable={false}
                onClick={() => {
                  setSelectedIdx(idx)
                  modalState[1](false)
                }}
              />
            ))}
          </div>
          <div className="break" />
        </div>
        <div className="footer">
          <Button
            buttonStyle="style2"
            className="bg-light-grey-color text-dark-color"
            onClick={() => modalState[1](false)}
          >
            닫기
          </Button>
        </div>
      </Modal>
    </>
  )
}