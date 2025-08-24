import { useEffect, useState } from "react";
import { NewsItem } from "./NewsItem";

export const NewsBoard = ({category}) => {
  const [article, setArticle] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotatlResults] = useState(0);

  const pageSize = 8;

  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&page=${page}&pageSize=${pageSize}&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setArticle(data.articles);
        setTotatlResults(data.totalResults);
      });
  },[category,page]);

  const handlePrev = () =>{
    if(page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if(page < Math.ceil(totalResults/pageSize)){
      setPage(page + 1);
    }
  };

  return (
    <div>
      <h2 className="text-center my-3">
        Latest <span className="badge bg-danger">News</span>
      </h2>
      {article.length === 0 && <p className="text-center">Loading...</p>}

      {article.map((news, index) => (
        <NewsItem
          key={index}
          title={news.title}  
          description={news.description}
          src={news.urlToImage}
          url={news.url}
        />
      ))}

      <div className="d-flex justify-content-center">
        <button className="btn btn-dark mx-3 mb-3 fs-6"
          onClick={handlePrev}
          disabled={page <= 1}>← Previous
        </button>
        <button className="btn btn-dark mx-3 mb-3"
          onClick={handleNext}
          disabled={page >= Math.ceil(totalResults / pageSize)}>Next →
        </button>
      </div>
    </div>  
  );
};
