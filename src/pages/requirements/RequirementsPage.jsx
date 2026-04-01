import TopicLandingLayout from '../../components/TopicLandingLayout.jsx'
import { topicStructure } from '../../data/topicStructure.js'

export default function RequirementsPage() {
  const topic = topicStructure.requirements

  return <TopicLandingLayout title={topic.title} description={topic.description} items={topic.items.map((item) => ({ ...item, to: `${topic.basePath}/${item.slug}` }))} />
}
