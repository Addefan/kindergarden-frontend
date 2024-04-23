import { useEffect, useState } from "react";
import { getFullName } from "@/services/getFullName.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getFeedbacksApi } from "@/api/state/feedback.js";

const FeedbackFeed = ({ childId }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [feedbacks, setFeedbacks] = useState([]);
  const [getFeedbacks, isFeedbacksLoading] = useLoaderAndErrors(getFeedbacksApi);

  useEffect(() => {
    (async () => {
      const data = await getFeedbacks({ page: currentPage, child: childId });
      setFeedbacks(data);
    })();
  }, []);

  const options = { year: "numeric", month: "long", day: "numeric" };

  useEffect(() => {
    if (feedbacks.count > 0) setPageCount(feedbacks.count / 5 + (feedbacks.count % 5 === 0 ? 0 : 1));
  }, [feedbacks.count]);

  return isFeedbacksLoading ?
    <Loader /> :
    pageCount <= 0 ?
      <div>Пока нет комментариев</div> :
      <>
        <div className="list-group mb-1">
          {feedbacks.results.map(({ author, text, is_internal, created_at }) => (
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
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((i) => (
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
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
};

export default FeedbackFeed;