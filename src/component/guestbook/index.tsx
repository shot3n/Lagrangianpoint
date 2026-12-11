import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Button } from "../button"
import { dayjs } from "../../const"
import { LazyDiv } from "../lazyDiv"
import { Modal } from "../modal"
import offlineGuestBook from "./offlineGuestBook.json"

// ▼ Apps Script 배포 후 받은 웹앱 URL(/exec)을 넣으세요. 비워두면 오프라인 샘플 모드로 동작합니다.
const GAS_URL = "https://script.google.com/macros/s/AKfycbx1xOjcRDoSIjQpcZkDQDXBeTytm_VermyN0RF3pJNIXP4S91G6W0qYQIx2qPUMusfAsQ/exec"

const RULES = {
  name: { maxLength: 10 },
  content: { maxLength: 100 },
  password: { minLength: 4, maxLength: 20 },
}

const PAGES_PER_BLOCK = 5
const POSTS_PER_PAGE = 5

type Post = {
  id: number
  timestamp: number
  name: string
  content: string
}

export const GuestBook = () => {
  const [posts, setPosts] = useState<Post[]>([])

  const guestbookListModalState = useState(false)
  const deleteGuestBookModalState = useState(false)
  const [deletePostId, setDeletePostId] = useState<number | null>(null)
  const writeGuestBookModalState = useState(false)

  const loadPosts = useCallback(async () => {
    if (GAS_URL) {
      try {
        const res = await fetch(`${GAS_URL}?offset=0&limit=3`)
        if (res.ok) {
          const data = await res.json()
          setPosts(Array.isArray(data.posts) ? data.posts : [])
        }
      } catch (error) {
        console.error("Error loading posts:", error)
      }
    } else {
      setPosts(offlineGuestBook.slice(0, 3))
    }
  }, [])

  useEffect(() => {
    void loadPosts()
  }, [loadPosts])

  return (
    <>
      <LazyDiv className="card guestbook">
        <h2 className="english">Guest Book</h2>

        <div className="break" />

        {posts.map((post) => (
          <div key={post.id} className="post">
            <div className="heading">
              <button
                type="button"
                className="close-button"
                aria-label="방명록 삭제"
                onClick={() => {
                  if (GAS_URL) {
                    setDeletePostId(post.id)
                    deleteGuestBookModalState[1](true)
                  }
                }}
              >
                {GAS_URL ? "삭제" : ""}
              </button>
            </div>
            <div className="body">
              <div className="title">
                <div className="name">{post.name}</div>
                <div className="date">
                  {dayjs.unix(post.timestamp).format("YYYY-MM-DD")}
                </div>
              </div>
              <div className="content">{post.content}</div>
            </div>
          </div>
        ))}

        <div className="break" />

        {GAS_URL && (
          <>
            <Button onClick={() => writeGuestBookModalState[1](true)}>
              방명록 작성하기
            </Button>
            <div className="break" />
          </>
        )}

        <Button onClick={() => guestbookListModalState[1](true)}>
          방명록 전체보기
        </Button>
      </LazyDiv>

      <Modal
        modalState={guestbookListModalState}
        className="guestbook-list-modal"
        closeOnClickBackground={true}
      >
        <GuestBookListModal
          loadPosts={loadPosts}
          onClose={() => guestbookListModalState[1](false)}
        />
      </Modal>

      <Modal
        modalState={deleteGuestBookModalState}
        className="delete-guestbook-modal"
        closeOnClickBackground={false}
      >
        <DeleteGuestBookModal
          postId={deletePostId}
          onSuccess={() => {
            deleteGuestBookModalState[1](false)
            void loadPosts()
          }}
          onCancel={() => {
            deleteGuestBookModalState[1](false)
          }}
        />
      </Modal>

      <Modal
        modalState={writeGuestBookModalState}
        className="write-guestbook-modal"
        closeOnClickBackground={false}
      >
        <WriteGuestBookModal
          loadPosts={loadPosts}
          onClose={() => writeGuestBookModalState[1](false)}
        />
      </Modal>
    </>
  )
}

const WriteGuestBookModal = ({
  loadPosts,
  onClose,
}: {
  loadPosts: () => Promise<void> | void
  onClose: () => void
}) => {
  const inputRef = useRef({}) as React.RefObject<{
    name: HTMLInputElement
    content: HTMLTextAreaElement
    password: HTMLInputElement
  }>
  const [loading, setLoading] = useState(false)

  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault()
        if (loading) return

        const name = inputRef.current.name?.value.trim() || ""
        const content = inputRef.current.content?.value.trim() || ""
        const password = inputRef.current.password?.value || ""

        if (!name) {
          alert("이름을 입력해주세요.")
          return
        }
        if (name.length > RULES.name.maxLength) {
          alert(`이름을 ${RULES.name.maxLength}자 이하로 입력해주세요.`)
          return
        }
        if (!content) {
          alert("내용을 입력해주세요.")
          return
        }
        if (content.length > RULES.content.maxLength) {
          alert(`내용을 ${RULES.content.maxLength}자 이하로 입력해주세요.`)
          return
        }
        if (password.length < RULES.password.minLength) {
          alert(`비밀번호를 ${RULES.password.minLength}자 이상 입력해주세요.`)
          return
        }

        setLoading(true)
        try {
          const res = await fetch(GAS_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify({ name, content, password }),
          })
          const data = await res.json()
          if (!res.ok || !data.ok) {
            throw new Error(data.error || res.statusText)
          }

          alert("방명록 작성이 완료되었습니다.")
          onClose()
          await loadPosts()
        } catch {
          alert("방명록 작성에 실패했습니다.")
        } finally {
          setLoading(false)
        }
      }}
    >
      <div className="header">
        <div className="title-group">
          <div className="title">방명록 작성하기</div>
          <div className="subtitle">
            신랑, 신부에게 축하의 마음을 전해주세요.
          </div>
        </div>
      </div>
      <div className="content">
        이름
        <input
          disabled={loading}
          type="text"
          placeholder="이름을 입력해주세요."
          ref={(ref) => {
            inputRef.current.name = ref as HTMLInputElement
          }}
          maxLength={RULES.name.maxLength}
        />
        내용
        <textarea
          disabled={loading}
          placeholder="축하 메세지를 100자 이내로 입력해주세요."
          ref={(ref) => {
            inputRef.current.content = ref as HTMLTextAreaElement
          }}
          maxLength={RULES.content.maxLength}
        />
        비밀번호
        <input
          disabled={loading}
          type="password"
          placeholder="비밀번호를 입력해주세요."
          ref={(ref) => {
            inputRef.current.password = ref as HTMLInputElement
          }}
          maxLength={RULES.password.maxLength}
        />
      </div>
      <div className="footer">
        <Button buttonStyle="style2" disabled={loading} type="submit">
          저장하기
        </Button>
        <Button
          buttonStyle="style2"
          type="button"
          className="bg-light-grey-color text-dark-color"
          onClick={onClose}
        >
          닫기
        </Button>
      </div>
    </form>
  )
}

const GuestBookListModal = ({
  loadPosts,
  onClose,
}: {
  loadPosts: () => Promise<void> | void
  onClose: () => void
}) => {
  const [posts, setPosts] = useState<Post[]>([])
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)

  const deleteGuestBookModalState = useState(false)
  const [deletePostId, setDeletePostId] = useState<number | null>(null)

  const loadPage = useCallback(async (page: number) => {
    setCurrentPage(page)
    if (GAS_URL) {
      try {
        const offset = page * POSTS_PER_PAGE
        const res = await fetch(
          `${GAS_URL}?offset=${offset}&limit=${POSTS_PER_PAGE}`,
        )
        if (res.ok) {
          const data = await res.json()
          const totalCount = Number(data.total || 0)
          const nextTotalPages = Math.max(1, Math.ceil(totalCount / POSTS_PER_PAGE))
          if (page !== 0 && page >= nextTotalPages) {
            void loadPage(nextTotalPages - 1)
            return
          }
          setPosts(Array.isArray(data.posts) ? data.posts : [])
          setTotalPages(nextTotalPages)
        }
      } catch (error) {
        console.error("Error loading posts:", error)
      }
    } else {
      setPosts(
        offlineGuestBook.slice(
          page * POSTS_PER_PAGE,
          (page + 1) * POSTS_PER_PAGE,
        ),
      )
      setTotalPages(Math.max(1, Math.ceil(offlineGuestBook.length / POSTS_PER_PAGE)))
    }
  }, [])

  useEffect(() => {
    void loadPage(0)
  }, [loadPage])

  const pages = useMemo(() => {
    const start = Math.floor(currentPage / PAGES_PER_BLOCK) * PAGES_PER_BLOCK
    const end = Math.min(start + PAGES_PER_BLOCK, totalPages)
    return Array.from({ length: end - start }).map((_, index) => index + start)
  }, [currentPage, totalPages])

  return (
    <>
      <div className="header">
        <div className="title">방명록 전체보기</div>
      </div>
      <div className="content">
        {posts.map((post) => (
          <div key={post.id} className="post">
            <div className="heading">
              <button
                type="button"
                className="close-button"
                aria-label="방명록 삭제"
                onClick={() => {
                  if (GAS_URL) {
                    setDeletePostId(post.id)
                    deleteGuestBookModalState[1](true)
                  }
                }}
              >
                {GAS_URL ? "삭제" : ""}
              </button>
            </div>
            <div className="body">
              <div className="title">
                <div className="name">{post.name}</div>
                <div className="date">
                  {dayjs.unix(post.timestamp).format("YYYY-MM-DD")}
                </div>
              </div>
              <div className="content">{post.content}</div>
            </div>
          </div>
        ))}

        <div className="break" />

        <div className="pagination">
          {pages[0] > 0 && (
            <button
              type="button"
              className="page"
              onClick={() => void loadPage(pages[0] - 1)}
            >
              이전
            </button>
          )}
          {pages.map((page) => (
            <button
              type="button"
              className={`page${page === currentPage ? " current" : ""}`}
              key={page}
              onClick={() => {
                if (page === currentPage) return
                void loadPage(page)
              }}
            >
              {page + 1}
            </button>
          ))}
          {pages[pages.length - 1] < totalPages - 1 && (
            <button
              type="button"
              className="page"
              onClick={() => void loadPage(pages[pages.length - 1] + 1)}
            >
              다음
            </button>
          )}
        </div>
      </div>
      <div className="footer">
        <Button
          buttonStyle="style2"
          className="bg-light-grey-color text-dark-color"
          onClick={onClose}
        >
          닫기
        </Button>
      </div>
      <Modal
        modalState={deleteGuestBookModalState}
        className="delete-guestbook-modal"
        closeOnClickBackground={false}
      >
        <DeleteGuestBookModal
          postId={deletePostId}
          onSuccess={() => {
            deleteGuestBookModalState[1](false)
            void loadPosts()
            void loadPage(currentPage)
          }}
          onCancel={() => {
            deleteGuestBookModalState[1](false)
          }}
        />
      </Modal>
    </>
  )
}

const DeleteGuestBookModal = ({
  postId,
  onSuccess,
  onCancel,
}: {
  postId: number | null
  onSuccess: () => void
  onCancel: () => void
}) => {
  const inputRef = useRef({} as HTMLInputElement)
  const [loading, setLoading] = useState(false)

  if (postId === null) return null

  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault()
        if (loading) return

        const password = inputRef.current.value || ""
        if (!password || password.length < RULES.password.minLength) {
          alert(`비밀번호를 ${RULES.password.minLength}자 이상 입력해주세요.`)
          return
        }

        setLoading(true)
        try {
          const res = await fetch(GAS_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify({ _method: "PUT", id: postId, password }),
          })
          const data = await res.json()

          if (!res.ok || !data.ok) {
            if (data.error === "bad_password") {
              alert("비밀번호가 일치하지 않습니다.")
            } else {
              alert("방명록 삭제에 실패했습니다.")
            }
            return
          }

          alert("삭제되었습니다.")
          onSuccess()
        } catch {
          alert("방명록 삭제에 실패했습니다.")
        } finally {
          setLoading(false)
        }
      }}
    >
      <div className="header">
        <div className="title">삭제하시겠습니까?</div>
      </div>
      <div className="content">
        <input
          disabled={loading}
          type="password"
          placeholder="비밀번호를 입력해주세요."
          ref={inputRef}
          maxLength={RULES.password.maxLength}
        />
      </div>
      <div className="footer">
        <Button buttonStyle="style2" disabled={loading} type="submit">
          삭제하기
        </Button>
        <Button
          buttonStyle="style2"
          type="button"
          className="bg-light-grey-color text-dark-color"
          onClick={onCancel}
        >
          닫기
        </Button>
      </div>
    </form>
  )
}