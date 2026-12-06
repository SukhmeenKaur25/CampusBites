
import { Link, useNavigate } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { FaCartPlus } from "react-icons/fa";

function UserHeader() {
  let isLogin = AuthServices.getIslogin();
  const nav = useNavigate();

  const Logout = () => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout!"
    }).then((result) => {
      if (result.isConfirmed) {
        AuthServices.clear();
        toast.info("Logout");
        nav("/login");
      }
    });
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-4" to="/">
          Campus <span className="text-danger">Bites</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navmenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav mx-auto gap-2">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/menu">Menu</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/viewCategory">Categories</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

          </ul>

          <div className="d-flex align-items-center gap-3">

            <Link to="/addToCart" className="nav-link">
              <FaCartPlus size={22} />
            </Link>

            <Link to="/orders" className="nav-link">
              My Orders
            </Link>

            {isLogin ? (
              <button
                className="btn btn-outline-danger"
                onClick={Logout}
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-primary">
                  Login
                </Link>

                <Link to="/register" className="btn btn-primary">
                  Register
                </Link>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}

export default UserHeader;
