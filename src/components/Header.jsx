import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    const title = 'Header of the website of the company of the mike and mike this is the header of the website'
    return (
        <header>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/user">User</Link>
                <Link to="/pagesA">Page A</Link>
                <Link to="/pagesB">Page B</Link>
                <Link to="/pagesC">Page C</Link>
                <Link to="/pagesD">Page D</Link>
                <Link to="/pagesE">Page E</Link>
            </nav>
            <h1>{title}</h1>
        </header>
    )   
}

export default Header

