import React from 'react';

function Skills() {
    const skillCategories = [
        {
            category: "Backend Development",
            icon: "⚙️",
            skills: [
                { name: "Node.js", level: 95, years: "5+" },
                { name: "Python", level: 90, years: "4+" },
                { name: "Go", level: 75, years: "2+" },
                { name: "Java", level: 85, years: "3+" },
                { name: "Express.js", level: 95, years: "5+" },
                { name: "Django", level: 85, years: "3+" },
                { name: "Spring Boot", level: 80, years: "3+" },
                { name: "RESTful APIs", level: 95, years: "5+" },
                { name: "GraphQL", level: 80, years: "2+" },
                { name: "Microservices", level: 90, years: "4+" }
            ]
        },
        {
            category: "DevOps & Infrastructure",
            icon: "🚀",
            skills: [
                { name: "Docker", level: 95, years: "4+" },
                { name: "Kubernetes", level: 85, years: "3+" },
                { name: "Jenkins", level: 90, years: "4+" },
                { name: "GitLab CI/CD", level: 85, years: "3+" },
                { name: "Terraform", level: 80, years: "2+" },
                { name: "Ansible", level: 75, years: "2+" },
                { name: "Helm", level: 80, years: "2+" },
                { name: "Prometheus", level: 75, years: "2+" },
                { name: "Grafana", level: 80, years: "2+" },
                { name: "ELK Stack", level: 70, years: "2+" }
            ]
        },
        {
            category: "Cloud Technologies",
            icon: "☁️",
            skills: [
                { name: "AWS", level: 95, years: "5+" },
                { name: "Azure", level: 85, years: "3+" },
                { name: "Google Cloud", level: 75, years: "2+" },
                { name: "Lambda", level: 90, years: "3+" },
                { name: "EC2", level: 95, years: "5+" },
                { name: "S3", level: 95, years: "5+" },
                { name: "RDS", level: 90, years: "4+" },
                { name: "DynamoDB", level: 85, years: "3+" },
                { name: "CloudFormation", level: 80, years: "3+" },
                { name: "VPC", level: 90, years: "4+" }
            ]
        },
        {
            category: "Databases & Storage",
            icon: "🗄️",
            skills: [
                { name: "PostgreSQL", level: 90, years: "4+" },
                { name: "MongoDB", level: 85, years: "3+" },
                { name: "MySQL", level: 90, years: "4+" },
                { name: "Redis", level: 85, years: "3+" },
                { name: "Elasticsearch", level: 75, years: "2+" },
                { name: "Cassandra", level: 70, years: "1+" },
                { name: "InfluxDB", level: 70, years: "1+" }
            ]
        },
        {
            category: "Monitoring & Security",
            icon: "🔒",
            skills: [
                { name: "CloudWatch", level: 90, years: "4+" },
                { name: "Datadog", level: 75, years: "2+" },
                { name: "New Relic", level: 80, years: "2+" },
                { name: "OWASP", level: 85, years: "3+" },
                { name: "SSL/TLS", level: 90, years: "4+" },
                { name: "IAM", level: 90, years: "4+" },
                { name: "Vault", level: 75, years: "2+" }
            ]
        },
        {
            category: "Tools & Others",
            icon: "🛠️",
            skills: [
                { name: "Git", level: 95, years: "5+" },
                { name: "Linux", level: 90, years: "5+" },
                { name: "Bash/Shell", level: 85, years: "4+" },
                { name: "YAML", level: 90, years: "4+" },
                { name: "JSON", level: 95, years: "5+" },
                { name: "JIRA", level: 85, years: "3+" },
                { name: "Confluence", level: 80, years: "3+" }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-[#111618] text-white">
            <div className="container mx-auto px-5 sm:px-10 md:px-20 lg:px-40 py-10">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8 text-center">Skills & Expertise</h1>
                    <p className="text-[#9db0b9] text-lg text-center mb-12 max-w-3xl mx-auto">
                        A comprehensive overview of my technical skills and years of experience across different 
                        technologies and domains.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {skillCategories.map((category, categoryIndex) => (
                            <div key={categoryIndex} className="bg-[#1c242a] p-6 rounded-lg shadow-lg">
                                <div className="flex items-center mb-6">
                                    <span className="text-3xl mr-3">{category.icon}</span>
                                    <h3 className="text-xl font-bold text-[#1193d4]">{category.category}</h3>
                                </div>
                                
                                <div className="space-y-4">
                                    {category.skills.map((skill, skillIndex) => (
                                        <div key={skillIndex} className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-white font-medium">{skill.name}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[#9db0b9] text-sm">{skill.years} years</span>
                                                    <span className="text-[#1193d4] font-bold">{skill.level}%</span>
                                                </div>
                                            </div>
                                            <div className="w-full bg-[#283339] rounded-full h-2">
                                                <div 
                                                    className="bg-gradient-to-r from-[#1193d4] to-[#0f7bb8] h-2 rounded-full transition-all duration-1000 ease-out"
                                                    style={{ width: `${skill.level}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 bg-[#1c242a] p-8 rounded-lg shadow-lg">
                        <h3 className="text-2xl font-bold mb-6 text-center text-[#1193d4]">Professional Summary</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div>
                                <div className="text-4xl font-bold text-[#1193d4] mb-2">5+</div>
                                <div className="text-[#9db0b9]">Years of Experience</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-[#1193d4] mb-2">25+</div>
                                <div className="text-[#9db0b9]">Projects Completed</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-[#1193d4] mb-2">8</div>
                                <div className="text-[#9db0b9]">Certifications</div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 bg-[#1c242a] p-6 rounded-lg shadow-lg">
                        <h4 className="text-lg font-bold mb-4 text-[#1193d4]">Learning Philosophy</h4>
                        <p className="text-[#9db0b9] leading-relaxed">
                            I believe in continuous learning and staying updated with the latest technologies. My approach 
                            to skill development involves hands-on practice, building real-world projects, and contributing 
                            to open-source communities. I'm always eager to learn new technologies and share knowledge 
                            with fellow developers.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Skills;
