import React, { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";
import { FaSignInAlt } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa6";
import "./header.css";
import axios from "axios";

const NavLLinks = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Accessories", link: "/accessories" },
  { title: "Blog", link: "/blog" },
  { title: "Contact", link: "/contact" },
];
export default function BottomHeader() {
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [categoryOpen, setCategoryOpen] = useState(false);
 
  useEffect(() => {
     const getAllCategory = async () => {
    const { data } = await axios.get("https://dummyjson.com/products/categories");
    setCategories(data);
  };
  getAllCategory();

  }, []);

  return (
    <div className="bottom-header">
      <div className="container">
        <nav className="nav">
          <div className="category-nav">
            <div
              className="category-btn"
              onClick={() => {
                setCategoryOpen(!categoryOpen);
              }}
            >
              <div className="nav">
                <IoMdMenu />
                <p>Browse Catgory</p>
                <IoMdArrowDropdown />
              </div>
              <div
                className={`category-nav-link  ${
                  categoryOpen == true ? "active" : " "
                } `}
              >
                {categories.map((category) => {
                  return (
                    <Link key={category.slug} to={category.slug}>
                      {category.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="nav-links">
              {NavLLinks.map((item, index) => {
                return (
                  <li
                    key={index}
                    className={location.pathname === item.link ? "active" : " "}
                  >
                    {" "}
                    <Link to={item.link}>{item.title}</Link>
                  </li>
                );
              })}
            </div>
          </div>
        </nav>
        <div className="sign-reg-icon">
          <Link to="/">
            {" "}
            <FaSignInAlt />
          </Link>
          <Link to="/">
            {" "}
            <FaUserPlus />
          </Link>
        </div>
      </div>
    </div>
  );
}
