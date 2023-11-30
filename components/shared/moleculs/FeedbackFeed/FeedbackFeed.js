import React, { useEffect, useState } from "react";
import { useFeedbacks } from "hooks/state/feedback";
import { getFullName } from "utils/getFullName";
import Loader from "components/shared/atoms/Loader";

const FeedbackFeed = ({ childId }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const { feedbacks, loading, count } = useFeedbacks({ page: currentPage, child: childId });

  const options = { year: "numeric", month: "long", day: "numeric" };

  useEffect(() => {
    if (count > 0) setPageCount(count / 5 + (count % 5 === 0 ? 0 : 1));
  }, [count]);

  return (
    <>
      {loading && <Loader />}
      {!loading && (
        <>
          {pageCount > 0 ? (
            <>
              <div className="list-group mb-1">
                {feedbacks.map(({ author, text, is_internal, created_at }) => (
                  <div className="list-group-item">
                    <div className=" float-end">
                      {is_internal && (
                        <small style={{ marginRight: "0.5rem" }} className="badge bg-danger">
                          внутренний
                        </small>
                      )}
                      <small>{new Date(created_at).toLocaleDateString("ru-RU", options)}</small>
                    </div>
                    <h5 className="mb-1">{getFullName(author?.user)}</h5>
                    <p className="mb-1">{text}</p>
                  </div>
                ))}
              </div>

              <nav aria-label="Page navigation example" className="mb-3">
                <ul className="pagination">
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Previous">
                      <span aria-hidden="true">&laquo;</span>
                    </a>
                  </li>
                  {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-noninteractive-element-interactions */}
                  {Array.from({ length: pageCount }, (_, i) => i + 1).map((i) => (
                    <li onClick={() => setCurrentPage(i)} className="page-item">
                      <div className="page-link">{i}</div>
                    </li>
                  ))}
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Next">
                      <span aria-hidden="true">&raquo;</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </>
          ) : (
            <div>Пока нет комментариев</div>
          )}
        </>
      )}
    </>
  );
};

export default FeedbackFeed;
