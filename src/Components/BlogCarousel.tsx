import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface Blog {
  title: string;
  description: string;
  tags: string[];
  image: string;
}

interface BlogCarouselProps {
  blogs: Blog[];
}

const BlogCarousel: React.FC<BlogCarouselProps> = ({ blogs }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="bg-[#F9FAFB] py-16 px-6 md:px-12 lg:px-20">
      <div className="text-center mb-10">
        <span className="bg-[#00669E] text-white px-4 py-2 rounded uppercase text-sm font-semibold tracking-wider inline-block mb-4">
          Insights & Blogs
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">
          Explore Industry Insights
        </h2>
        <p className="text-gray-600 mt-3 text-lg">
          Discover our latest articles on food, pharma, and water filtration innovation.
        </p>
      </div>

      <Slider {...settings}>
        {blogs.map((blog, index) => (
          <div key={index} className="px-3">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden group transition-transform duration-300 hover:-translate-y-2">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {blog.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {blog.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default BlogCarousel;
