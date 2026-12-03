import React from 'react'
import { Link } from 'react-router-dom'
export default function HeaderApp() {
  return (
   <nav
  className="navbar navbar-expand-lg shadow-sm py-2 px-3"
  style={{ backgroundColor: "#546e7a" }}
>
  <div className="container-fluid">
    {/* Hamburger Toggle Button on the left */}
    <button
      className="navbar-toggler border-0 rounded-1 shadow-sm p-3 me-3"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#taskManagerNavbar"
      aria-controls="taskManagerNavbar"
      aria-expanded="false"
      aria-label="Toggle navigation"
      style={{ backgroundColor: "#eeff41" }}
    >
      <span className="navbar-toggler-icon" />
    </button>
    {/* Brand Title & Icon (Centered on mobile/tablet, aligned on desktop) */}
    <Link to="/"
      className="navbar-brand text-white fs-3 fw-normal d-flex align-items-center mx-auto mx-lg-0"
      
    >
      <i className="bi bi-clipboard-minus-fill me-2 fs-2" />
      <span>Task Manager</span>
    </Link>
    {/* Invisible spacer to keep Brand centered on mobile when hamburger is on the left */}
    <div className="d-lg-none" style={{ width: 56 }} />
    {/* Collapsible Navigation Links */}
    <div
      className="collapse navbar-collapse justify-content-end"
      id="taskManagerNavbar"
    >
      <ul className="navbar-nav mt-3 mt-lg-0 gap-2 gap-lg-4">
        <li className="nav-item">
          <Link to="/add-task" className="nav-link text-white fw-medium" href="#add-task">
            Add Task
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/manage-task" className="nav-link text-white fw-medium" href="#manage-task">
            Manage Task
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/edit-task" className="nav-link text-white fw-medium" href="#update-task">
            Update Task
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

  )
}
