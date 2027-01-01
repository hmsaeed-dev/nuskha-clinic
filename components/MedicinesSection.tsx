export function MedicinesSection() {
  return (
    <section id="medicines" aria-labelledby="library-heading" className="reveal bg-surface py-12 sm:py-16 md:py-24">
      <div className="page-container grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-label text-label-sm uppercase tracking-widest text-brand-accent mb-3">Medicines</p>
          <h2 id="library-heading" className="font-headline text-headline-lg text-text-primary text-balance">
            Find a symptom in the reference books.
          </h2>
          <p className="mt-4 font-body text-body-lg text-text-secondary">
            Search Kent’s Repertory by symptom.
            Narrow the results by chapter, then check the heading and page.
          </p>
          <p className="mt-4 font-body text-body-md text-text-secondary">
            Looking for a medicine? Search by name, abbreviation or alias.
            The test library includes 688 Boericke profiles and 65,592 Kent symptom headings. Clarke entries point to the index.
            Lookups leave the patient’s record untouched.
          </p>
        </div>
        <figure className="rounded-xl border border-border bg-bg-app p-5 sm:p-8">
          <figcaption className="font-label text-label-lg text-text-secondary">Example search</figcaption>
          <ul className="my-5 flex flex-wrap gap-3 font-body text-body-lg text-text-primary">
            <li className="rounded-md border border-border bg-surface px-4 py-2">headache</li>
          </ul>
          <div className="border-t border-border pt-5">
            <p className="font-label text-label-sm text-text-secondary">Kent · Head · p. 132</p>
            <p className="font-headline text-headline-lg text-text-primary mt-2">Pain, headache in general</p>
          </div>
          <p className="mt-5 font-body text-body-md text-text-secondary">
            The result includes the chapter and page so you can check the original entry.
          </p>
        </figure>
      </div>
    </section>
  );
}
