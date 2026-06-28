import { motion } from 'framer-motion'
import { FiCalendar, FiClock, FiUsers } from 'react-icons/fi'

const EventsSection = ({ events }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <FiCalendar className="w-6 h-6 text-amber-500" />
        Upcoming Events
      </h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {events.map((event) => (
          <motion.div
            key={event.id}
            variants={cardVariants}
            whileHover={{ y: -6 }}
            className="group bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
          >
            <div className="relative">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="flex items-center gap-1 text-sm font-medium">
                  <FiClock className="w-4 h-4" />
                  {event.date}
                </span>
                <span className="flex items-center gap-1 text-sm font-medium">
                  <FiUsers className="w-4 h-4" />
                  {event.interested} interested
                </span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-gray-800 dark:text-white">{event.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{event.description}</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all w-full"
              >
                Join Event
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default EventsSection