import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Layout({ children }) {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <div
            className="relative flex h-auto min-h-screen w-full flex-col bg-[#111618] dark group/design-root overflow-x-hidden"
            style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
        >
            <div className="layout-container flex h-full grow flex-col">
                <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#283339] px-10 py-3">
                    <Link to="/" className="flex items-center gap-4 text-white">
                        <div className="size-4">
                            <svg
                                fill="none"
                                viewBox="0 0 48 48"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <g clipPath="url(#clip0_6_319)">
                                    <path
                                        d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z"
                                        fill="currentColor"
                                    ></path>
                                </g>
                                <defs>
                                    <clipPath id="clip0_6_319">
                                        <rect
                                            fill="white"
                                            height="48"
                                            width="48"
                                        ></rect>
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
                            Dushyant's Dashboard
                        </h2>
                    </Link>
                    <div className="flex flex-1 justify-end gap-8">
                        <div className="flex items-center gap-9">
                            <Link
                                to="/about"
                                className={`text-sm font-medium leading-normal transition-colors duration-200 ${
                                    isActive('/about') 
                                        ? 'text-[#1193d4]' 
                                        : 'text-white hover:text-[#1193d4]'
                                }`}
                            >
                                About Me
                            </Link>
                            <Link
                                to="/projects"
                                className={`text-sm font-medium leading-normal transition-colors duration-200 ${
                                    isActive('/projects') 
                                        ? 'text-[#1193d4]' 
                                        : 'text-white hover:text-[#1193d4]'
                                }`}
                            >
                                Projects
                            </Link>
                            <Link
                                to="/skills"
                                className={`text-sm font-medium leading-normal transition-colors duration-200 ${
                                    isActive('/skills') 
                                        ? 'text-[#1193d4]' 
                                        : 'text-white hover:text-[#1193d4]'
                                }`}
                            >
                                Skills
                            </Link>
                            <Link
                                to="/contact"
                                className={`text-sm font-medium leading-normal transition-colors duration-200 ${
                                    isActive('/contact') 
                                        ? 'text-[#1193d4]' 
                                        : 'text-white hover:text-[#1193d4]'
                                }`}
                            >
                                Contact
                            </Link>
                        </div>
                        <div
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                            style={{
                                backgroundImage:
                                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuACrGTM7fl008z6lOpxs5uopgbMlV5MQOHZvMa76uXqWkQO7c1iPEIBHRomlDPe65eLT-egZSID28Dx7V1OUTo85hDud8gKzFSfyJo9zKRDlqKarfQxpatN5iU9gzFma4Rbxs7ZUqKzc1xZKasO7upkwZdKdgOV3GRnrdwr7OsNrkaUtu8YAVUXqhzqrkYvxdYrIE-BMd-1mWSDh-LIjlmRGLy9I2sOvPCpq2R3xCWq2dM7nn6AxYmp9pcZtHUc-jFylueBP4shsOo")',
                            }}
                        ></div>
                    </div>
                </header>
                
                <main className="flex-1">
                    {children}
                </main>

                <footer className="flex justify-center">
                    <div className="flex max-w-[960px] flex-1 flex-col">
                        <footer className="flex flex-col gap-6 px-5 py-10 text-center @container">
                            <div className="flex flex-wrap justify-center gap-4">
                                <a href="https://linkedin.com/in/dushyant" target="_blank" rel="noopener noreferrer">
                                    <div
                                        className="text-[#9db0b9] hover:text-[#1193d4] transition-colors duration-200"
                                        data-icon="LinkedinLogo"
                                        data-size="24px"
                                        data-weight="regular"
                                    >
                                        <svg
                                            fill="currentColor"
                                            height="24px"
                                            viewBox="0 0 256 256"
                                            width="24px"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z"></path>
                                        </svg>
                                    </div>
                                </a>
                                <a href="https://github.com/dushyant" target="_blank" rel="noopener noreferrer">
                                    <div
                                        className="text-[#9db0b9] hover:text-[#1193d4] transition-colors duration-200"
                                        data-icon="GithubLogo"
                                        data-size="24px"
                                        data-weight="regular"
                                    >
                                        <svg
                                            fill="currentColor"
                                            height="24px"
                                            viewBox="0 0 256 256"
                                            width="24px"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z"></path>
                                        </svg>
                                    </div>
                                </a>
                            </div>
                            <p className="text-[#9db0b9] text-base font-normal leading-normal">
                                @2024 Dushyant Verma. All rights reserved.
                            </p>
                        </footer>
                    </div>
                </footer>
            </div>
        </div>
    );
}

export default Layout;
