import React, { useState } from "react";
import styles from "../styles/FaqSection.module.scss";

const FAQ_ONE=import.meta.env.VITE_FAQ_ONE
const FAQ_TWO=import.meta.env.VITE_FAQ_TWO
const FAQ_THREE=import.meta.env.VITE_FAQ_THREE
const FAQ_FOUR=import.meta.env.VITE_FAQ_FOUR
const FAQ_FIVE=import.meta.env.VITE_FAQ_FIVE
const FAQ_SIX=import.meta.env.VITE_FAQ_SIX
const FAQ_SEVEN=import.meta.env.VITE_FAQ_SEVEN

const faqs = [
  {
    question: "How do I make Chrome my default web browser?",
    answer: (
      <>
        You can set Chrome as your default browser on Windows or Mac operating
        systems as well as your iPhone, iPad or Android device. When you set
        Chrome as your default browser, any link you click will automatically
        open in Chrome..&nbsp;
        <a
          href={FAQ_ONE}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.faqLink}
        >
          Find specific instructions for your device here.
        </a>
      </>
    ),
  },
  {
    question: "How can I customise Chrome?",
    answer: (
      <>
        You can test out different colours, themes and settings in real time by
        opening a new tab in Chrome and clicking the “Customise Chrome” icon in
        the bottom right corner. A new side panel will open with the available
        customisation features. &nbsp;
        <a
          href={FAQ_TWO}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.faqLink}
        >
          Learn more about customising Chrome.
        </a>
      </>
    ),
  },
  {
    question: "What are Chrome's safety settings?",
    answer: (
      <>
        Chrome uses cutting-edge safety and security features to help you manage
        your safety. Use Safety Check to instantly audit for compromised
        passwords, safe browsing status and any available Chrome updates.&nbsp;
        <a
          href={FAQ_THREE}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.faqLink}
        >
          Learn more about safety and security on Chrome.
        </a>
      </>
    ),
  },
  {
    question: "What is Chrome’s password manager?",
    answer: (
      <>
        Chrome uses{" "}
        <a
          href={FAQ_FOUR}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.faqLink}
        >
          Google Password Manager
        </a>
        , which makes it simple to save, manage and protect your passwords
        online. It also helps you create strong, unique passwords for every
        account you use.&nbsp;
        <a
          href={FAQ_FIVE}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.faqLink}
        >
          Learn more about Google Password Manager.
        </a>
      </>
    ),
  },
  {
    question: "How do I add a browser extension to Chrome?",
    answer: (
      <>
        It’s easy to add extensions to Chrome for desktop. Simply visit the
        Chrome Web Store, find and select the extension you want, and click Add
        to Chrome. Some extensions might need additional permissions. To use the
        extension, click on its icon to the right of the address bar.&nbsp;
        <a
          href={FAQ_SIX}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.faqLink}
        >
          Learn more about extensions.
        </a>
      </>
    ),
  },
  {
    question: "How do I update Chrome?",
    answer: (
      <>
        Normally updates happen in the background when you close and reopen your
        computer's browser.
        <br />
        If you haven’t closed your browser in a while, you might see a pending
        update.&nbsp;
        <a
          href={FAQ_SEVEN}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.faqLink}
        >
          Learn more about Chrome updates.
        </a>
      </>
    ),
  },
];

const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(null);

  const handleToggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className={styles.faqSection}>
      <h1 className={styles.title}>Frequently asked questions</h1>
      <ul className={styles.faqList}>
        {faqs.map((faq, idx) => (
          <li key={faq.question} className={styles.faqItem}>
            <button
              className={styles.faqQuestion}
              onClick={() => handleToggle(idx)}
              aria-expanded={openIdx === idx}
              aria-controls={`faq-answer-${idx}`}
            >
              <span>{faq.question}</span>
              <span className={styles.plusIcon}>
                {openIdx === idx ? "-" : "+"}
              </span>
            </button>
            {openIdx === idx && (
              <div id={`faq-answer-${idx}`} className={styles.faqAnswer}>
                {faq.answer}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default FaqSection;
