import React from "react";
import { FaEye, FaStar, FaRegStar } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    thumbnail_url,
    author,
    details,
    rating,
    total_view,
    tags,
  
  } = news;
  const formattedDate = new Date(
    news.author.published_date
  ).toLocaleDateString();
  
  return (
    <div className="card w-full bg-base-100 shadow-xl  border-gray-200 hover:shadow-2xl transition duration-300">
      <figure>
        <img
          src={thumbnail_url}
          alt="News Thumbnail"
          className="w-full h-56 object-cover"
        />
      </figure>

      <div className="card-body">
        {/* Title */}
        <h2 className="card-title text-lg font-semibold text-gray-800">
          {title}
          {rating.badge && (
            <div className="badge badge-secondary uppercase">
              {rating.badge}
            </div>
          )}
        </h2>

        {/* Author & Published Date */}
        <div className="flex items-center gap-3 my-2">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <p className="font-medium text-gray-700">{author.name}</p>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Details */}
        <p className="text-sm text-gray-700 mb-3">
          {details.length > 180 ? details.slice(0, 180) + "..." : details}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <span key={index} className="badge badge-outline">
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-2">
          {/* Rating */}
          <div className="flex items-center text-yellow-500">
            {Array.from({ length: 5 }, (_, i) =>
              i < rating.number ? (
                <FaStar key={i} />
              ) : (
                <FaRegStar key={i} className="text-gray-400" />
              )
            )}
          </div>

          {/* Views */}
          <div className="flex items-center text-gray-500 text-sm">
            <FaEye className="mr-1" /> {total_view.toLocaleString()} views
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
