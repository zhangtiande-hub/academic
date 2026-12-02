import journalEntries from "../../config/journal.json";
import "../css/Journal.css";

const formatDate = new Intl.DateTimeFormat("en", {
  year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
});

const entries = [...journalEntries].sort((left, right) => right.date.localeCompare(left.date));

export default function Journal() {
  return (
    <section className="journal" id="journal" aria-labelledby="journal-heading">
      <h2 className="card-title" id="journal-heading">Journal</h2>
      {entries.length === 0 ? <p className="journal-empty">No entries yet.</p> : (
        <div className="journal-entries">
          {entries.map(({ title, date, paragraphs }, index) => (
            <article className="journal-entry" key={`${date}-${index}`}>
              <time dateTime={date}>{formatDate.format(new Date(date))}</time>
              <h3>{title}</h3>
              {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
