import React from 'react';

function About() {
    return (
        <div className="min-h-screen bg-[#111618] text-white">
            <div className="container mx-auto px-5 sm:px-10 md:px-20 lg:px-40 py-10">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8 text-center">About Me</h1>
                    
                    <div className="bg-[#1c242a] p-8 rounded-lg shadow-lg mb-8">
                        <h2 className="text-2xl font-bold mb-6 text-[#1193d4]">My Journey</h2>
                        <p className="text-[#9db0b9] text-lg leading-relaxed mb-6">
                            I'm Dushyant Verma, a passionate backend developer, DevOps engineer, and cloud technologies expert 
                            with over 5 years of experience in building scalable and efficient applications. My journey in 
                            technology started with a curiosity about how things work behind the scenes.
                        </p>
                        <p className="text-[#9db0b9] text-lg leading-relaxed mb-6">
                            I specialize in creating robust backend systems using modern technologies like Node.js, Python, 
                            and Go. My expertise extends to DevOps practices, where I help teams implement CI/CD pipelines, 
                            containerization with Docker, and orchestration with Kubernetes.
                        </p>
                        <p className="text-[#9db0b9] text-lg leading-relaxed">
                            In the cloud space, I work extensively with AWS, Azure, and GCP, designing serverless architectures 
                            and implementing cloud security best practices. I believe in continuous learning and staying 
                            updated with the latest technologies and industry trends.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-[#1c242a] p-6 rounded-lg shadow-lg">
                            <h3 className="text-xl font-bold mb-4 text-[#1193d4]">Education</h3>
                            <div className="text-[#9db0b9]">
                            <p className="font-semibold text-white mb-2">Master's of Computer Application</p>
                                <p className="mb-2">S.S Jain Subodh P.G College, Jaipur</p>
                                <p className="text-sm">2025 - 2027</p>
                                <p className="font-semibold text-white mb-2">Bachelor's of Computer Application</p>
                                <p className="mb-2">Mohta P.G College, Rajgarh</p>
                                <p className="text-sm">2022 - 2025</p>
                            </div>
                        </div>

                        <div className="bg-[#1c242a] p-6 rounded-lg shadow-lg">
                            <h3 className="text-xl font-bold mb-4 text-[#1193d4]">Certifications</h3>
                            <div className="text-[#9db0b9] space-y-2">
                                <div>
                                    <p className="font-semibold text-white">AWS Solutions Architect</p>
                                    <p className="text-sm">Amazon Web Services</p>
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Certified Kubernetes Administrator</p>
                                    <p className="text-sm">Cloud Native Computing Foundation</p>
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Azure DevOps Engineer Expert</p>
                                    <p className="text-sm">Microsoft</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#1c242a] p-8 rounded-lg shadow-lg mt-8">
                        <h3 className="text-2xl font-bold mb-6 text-[#1193d4]">My Philosophy</h3>
                        <p className="text-[#9db0b9] text-lg leading-relaxed">
                            I believe in writing clean, maintainable code and following best practices in software development. 
                            My approach to problem-solving involves breaking down complex challenges into manageable pieces 
                            and leveraging the right tools for the job. I'm passionate about mentoring others and 
                            contributing to open-source projects that make a difference.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
