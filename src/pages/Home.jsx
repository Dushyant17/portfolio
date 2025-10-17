import React from 'react';

function Home() {
    return (
        <div className="min-h-screen bg-[#111618] text-white">
            <div className="px-5 sm:px-10 md:px-20 lg:px-40 flex flex-1 flex-col py-5">
                <div className="flex p-4">
                    <div className="flex w-full flex-col gap-4 items-center">
                        <div className="flex gap-4 flex-col items-center">
                            <div
                                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32"
                                style={{
                                    backgroundImage:
                                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA-tRX-Hf4nea--Zp_AWm4iEQ09SSjAljCO3yn_SzeH17RR3CfEOFqKTnpEioVRCsaCh1hYzjSRM-On8wGM9gv7ARsrDdUxFg3PMYIewf9rQq1O3MUHmsDvkhnKHk3lXHiDby0F5S3CBSfnp-GZF3aV7gH-VF3iETlqOsn9fke17o1Y1PC9Lf2BEL4fRDl-mTmyISSUc_GIYVjk2zxElLl0zi2nkderfDI9eqp_MNUiq0hgUupLg6MWJt79p4jdMjmQjRJZT5X81E8")',
                                }}
                            ></div>
                            <div className="flex flex-col items-center justify-center">
                                <p className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">
                                    Dushyant Verma
                                </p>
                                <p className="text-[#9db0b9] text-base font-normal leading-normal text-center">
                                    Backend, DevOps, and Cloud Technologies
                                    Expert
                                </p>
                                <p className="text-[#9db0b9] text-base font-normal leading-normal text-center">
                                    Passionate web developer with expertise
                                    in backend systems, DevOps practices,
                                    and cloud solutions. Dedicated to
                                    building scalable and efficient
                                    applications.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8">
                    <div className="col-span-1 bg-[#1c242a] p-6 rounded-lg shadow-lg">
                        <h3 className="text-white text-xl font-bold mb-4">
                            Key Metrics
                        </h3>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#1193d4]">
                                    checklist
                                </span>
                                <p className="text-[#9db0b9]">
                                    <span className="text-white font-bold">
                                        25+
                                    </span>{" "}
                                    Projects Completed
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#1193d4]">
                                    work_history
                                </span>
                                <p className="text-[#9db0b9]">
                                    <span className="text-white font-bold">
                                        5+
                                    </span>{" "}
                                    Years of Experience
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#1193d4]">
                                    military_tech
                                </span>
                                <p className="text-[#9db0b9]">
                                    <span className="text-white font-bold">
                                        8
                                    </span>{" "}
                                    Certifications
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-1 md:col-span-2 bg-[#1c242a] p-6 rounded-lg shadow-lg">
                        <h3 className="text-white text-xl font-bold mb-4">
                            Recent GitHub Activity
                        </h3>
                        <div className="flex flex-col gap-4 text-[#9db0b9]">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#6c7b84]">
                                    code
                                </span>
                                <p>
                                    <a
                                        className="text-[#1193d4] hover:underline"
                                        href="#"
                                    >
                                        Commit on backend-api
                                    </a>
                                    - Added user authentication module (2
                                    hours ago)
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#6c7b84]">
                                    fork_right
                                </span>
                                <p>
                                    <a
                                        className="text-[#1193d4] hover:underline"
                                        href="#"
                                    >
                                        Forked react-dashboard
                                    </a>
                                    - Exploring new UI frameworks (1 day
                                    ago)
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#6c7b84]">
                                    star
                                </span>
                                <p>
                                    <a
                                        className="text-[#1193d4] hover:underline"
                                        href="#"
                                    >
                                        Starred awesome-devops-tools
                                    </a>
                                    - Curating useful resources (3 days ago)
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#6c7b84]">
                                    rebase
                                </span>
                                <p>
                                    <a
                                        className="text-[#1193d4] hover:underline"
                                        href="#"
                                    >
                                        Opened PR on cloud-infra
                                    </a>
                                    - Refactor AWS Lambda functions (1 week
                                    ago)
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-1 md:col-span-3 bg-[#1c242a] p-6 rounded-lg shadow-lg">
                        <h3 className="text-white text-xl font-bold mb-4">
                            Skills Matrix
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-[#9db0b9]">
                            <div>
                                <p className="font-bold text-white mb-2">
                                    Backend
                                </p>
                                <ul className="list-disc list-inside space-y-1">
                                    <li>Node.js (Expert)</li>
                                    <li>Python/Django (Advanced)</li>
                                    <li>Go (Intermediate)</li>
                                    <li>Microservices (Expert)</li>
                                    <li>RESTful APIs (Expert)</li>
                                </ul>
                            </div>
                            <div>
                                <p className="font-bold text-white mb-2">
                                    DevOps
                                </p>
                                <ul className="list-disc list-inside space-y-1">
                                    <li>Docker (Expert)</li>
                                    <li>Kubernetes (Advanced)</li>
                                    <li>CI/CD (Expert)</li>
                                    <li>Terraform (Intermediate)</li>
                                    <li>Ansible (Intermediate)</li>
                                </ul>
                            </div>
                            <div>
                                <p className="font-bold text-white mb-2">
                                    Cloud
                                </p>
                                <ul className="list-disc list-inside space-y-1">
                                    <li>AWS (Expert)</li>
                                    <li>Azure (Advanced)</li>
                                    <li>GCP (Intermediate)</li>
                                    <li>Serverless (Expert)</li>
                                    <li>Cloud Security (Advanced)</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
