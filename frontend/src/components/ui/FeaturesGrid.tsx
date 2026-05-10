import { Brain, ShieldCheck, MessageSquare, Clock, BarChart3, Users } from 'lucide-react'

const features = [
  { title: 'Smart Creator Matching', description: 'Our algorithm surfaces the highest-converting creators for your specific niche, audience demographics, and budget.', icon: Brain },
  { title: 'Fraud-Free Guarantee', description: 'Every creator undergoes follower authenticity checks, engagement verification, and identity validation before listing.', icon: ShieldCheck },
  { title: 'Integrated Messaging', description: 'Brief, negotiate, and manage creators all in one inbox. No more scattered emails and lost attachments.', icon: MessageSquare },
  { title: 'Deadline Management', description: 'Automated reminders and milestone tracking keep campaigns on schedule without you chasing anyone.', icon: Clock },
  { title: 'Live Campaign Analytics', description: 'Track views, engagement, link clicks, and estimated EMV in real time as your content goes live.', icon: BarChart3 },
  { title: 'Team Collaboration', description: 'Invite teammates to review creators, approve content, and manage payments with role-based access.', icon: Users },
]

const FeaturesGrid = () => {
  return (
    <section id="features" className="px-6 lg:px-[161px]">
      <div className="max-w-[1599px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {features.map((feature, index) => (
            <div key={feature.title} className="feature-card flex flex-col gap-[31px] p-[52px] border border-purple-border rounded-[52px] animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="w-[73px] h-[73px] bg-purple-icon-bg rounded-[21px] flex items-center justify-center">
                <feature.icon size={36} className="text-white" />
              </div>
              <div className="flex flex-col gap-[14px]">
                <h3 className="font-heading font-bold text-[26px] lg:text-[31px] leading-[41.5px] text-text-secondary">{feature.title}</h3>
                <p className="text-lg lg:text-[23px] leading-[38px] text-text-secondary">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesGrid
