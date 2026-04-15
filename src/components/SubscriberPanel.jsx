export function SubscriberPanel({ activeSubscribers, setActiveSubscribers }) {
  return (
    <section className="subscriber-panel">
      <span>Subscriber aktif:</span>
      {Object.keys(activeSubscribers).map((serviceName) => (
        <label key={serviceName}>
          <input
            type="checkbox"
            checked={activeSubscribers[serviceName]}
            onChange={() =>
              setActiveSubscribers((prev) => ({
                ...prev,
                [serviceName]: !prev[serviceName],
              }))
            }
          />
          {serviceName}
        </label>
      ))}
    </section>
  )
}
