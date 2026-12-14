import Hero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import GitHubRepos from '../components/GitHubRepos'
import Contact from '../components/Contact'
import { profile, skills, projects } from '../data/profile'

export default function Home() {
  return (
    <>
      <Hero {...profile} />
      <About intro={profile.intro} skills={skills} />
      <Projects items={projects} />
      {profile.githubUsername !== 'YOUR_USERNAME' && <GitHubRepos username={profile.githubUsername} />}
      <Contact myEmail={profile.email} />
    </>
  )
}
