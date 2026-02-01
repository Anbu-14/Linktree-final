// import { useState } from "react";

// function FaqItem({ question, answer }) {
//   const [open, setOpen] = useState(false);

//   return (
//     <div className="faq-item">
//       <button
//         className={`faq-question ${open ? "active" : ""}`}
//         onClick={() => setOpen(!open)}
//       >
//         {question}
//       </button>

//       <div className={`faq-answer${open ? "open" : ""}`}>
//         <p>{answer}</p>
//       </div>
      
//     </div>
//   );
// }

// export default function Faq() {
//   return (
//     <div className="faq">
//       <h1 id="fiveTitle">Questions? Answered</h1>
//       <FaqItem
//         question="Why do I need a link in bio tool?"
//         answer="Right now, every time youve got something new to share, you have to go 
//         to every single one of your channels to change the link in each of your bios. Its 
//         time-consuming and complicated , making it so much harder to keep everything up to date.A link
//          in bio tool means you never have to compromise, or remove one link from your bio so you can add 
//          another. You can keep everything you want to share online in one link. When youve got a change, you 
//          only ever have to make it once."
//       />
//       <FaqItem
//         question="Is Linktree the original link in bio tool?"
//         answer="The short answer? Yes!Back in 2016, we created Linktree as an easy way to
//          link out to all socials and unify digital ecosystems, pioneering the link-in-bio
//           category. Linktree remains the leading, biggest and most popular link-in-bio solution 
//            but thats just the beginning.  You can use your Linktree URL or QR code anywhere your 
//            audience is, including on your business cards, in your email signature, on paper-based 
//            posters and brochures, and even on your resumé. If you dont have a website, thats fine. 
//            If you have a Linktree, you dont need one!"
//       />
//       <FaqItem
//         question="Can you get paid and sell things from a Linktree?"
//         answer="Yes, you can! We offer plenty of ways to sell products and monetize your audience.
//          You can collect revenue from affiliate links, and sell your products right in your Linktree.
//           Monetisation features are only available for selected countries, see this Help Article for more.A 
//           lot of Linktree creators see incredible results with online sales on Linktree, because it removes the
//            extra steps involved in a purchase.We love how Linktree has helped us manage our business by having 
//            all social media and ways to pay in one location. The QR code has made it easy for customers to access 
//            it all!  Tiffany"
//       />
//       <FaqItem
//             question="Is Linktree safe to use on all of my social media profiles?"
//             answer="Linktree is trusted by all social platforms, and is even used on many 
//             of Facebook, Instagram and TikToks own social media accounts! Because Linktree 
//             is the original and most popular link-in-bio tool, the linktr.ee URL is a trusted,
//              identifiable and familiar link that audiences feel comfy and safe clicking on."
//       />
//       <FaqItem
//             question="How many links should I have on my Linktree?"
//             answer="This depends on two things. If your priority is click-throughs and conversion, we
//              recommend having 3-7 links on your Linktree at once (based on our most successful creators). 
//              Including too many options for your visitors slows down their course of action.That said: 
//              for certain creators whose priority is display, education and showcasing (e.g. a record label
//               with a library of new releases to promote, or a management company looking to showcase their 
//               full roster of clients), including more than seven links fulfils their purpose perfectly.You can 
//               use features on Linktree to add subheadings, sections, animation and other prioritisation methods
//                to your links  so no matter how many things youve got to share, you can drive your visitors to
//                 whats most important, first.."
//       />
//       <FaqItem
//             question="How many links should I have on my Linktree?"
//             answer="Yes, Linktree has a free plan."
//       />
//         <FaqItem
//             question="Do I need a website to use Linktree?"
//             answer="No, you dont! Linktree can act as your very own mini-website to share,
//             sell and grow without any of the time and effort it takes to build and maintain 
//             a regular website. You can create a design that fully reflects your personality and 
//             brand in seconds, with no knowledge, skills or experience needed. If you already have a website, 
//             thats great: you can add it to your Linktree.I hardly touch my website any more. I just 
//             send people to my Linktree! Its a good-looking, fresh interface… so much more dynamic. I 
//             can take a few minutes, update my links and put my phone away rather than spending 45 struggling 
//             on WordPress.  @ashleyhopeperez"
//         />
//         <FaqItem
//             question="Where can I download the app?"
//             answer="Find it in the App Store, and in the Google Play store!"
//         />
//     </div>
//   );
// }

import { useState } from "react";

function FaqItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="faq-item">
      <button
        className={`faq-question ${isOpen ? "active" : ""}`}
        onClick={onClick}
      >
        {question}
      </button>

      <div className={`faq-answer ${isOpen ? "open" : ""}`}>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "Why do I need a link in bio tool?",
      answer: `Right now, every time youve got something new to share, you have to go 
       to every single one of your channels to change the link in each of your bios. Its 
        time-consuming and complicated , making it so much harder to keep everything up to date.A link
         in bio tool means you never have to compromise, or remove one link from your bio so you can add 
         another. You can keep everything you want to share online in one link. When youve got a change, you 
         only ever have to make it once.`
    },
    {
      question: "Is Linktree the original link in bio tool?",
      answer: `The short answer? Yes!Back in 2016, we created Linktree as an easy way to
         link out to all socials and unify digital ecosystems, pioneering the link-in-bio
          category. Linktree remains the leading, biggest and most popular link-in-bio solution 
           but thats just the beginning.  You can use your Linktree URL or QR code anywhere your 
           audience is, including on your business cards, in your email signature, on paper-based 
           posters and brochures, and even on your resumé. If you dont have a website, thats fine. 
           If you have a Linktree, you dont need one!`
    },
    {
      question: "Can you get paid and sell things from a Linktree?",
      answer: `Yes, you can! We offer plenty of ways to sell products and monetize your audience.
         You can collect revenue from affiliate links, and sell your products right in your Linktree.
          Monetisation features are only available for selected countries, see this Help Article for more.A 
          lot of Linktree creators see incredible results with online sales on Linktree, because it removes the
           extra steps involved in a purchase.We love how Linktree has helped us manage our business by having 
           all social media and ways to pay in one location. The QR code has made it easy for customers to access 
           it all!  Tiffany`
    },
    {
      question: "Is Linktree safe to use on all of my social media profiles?",
      answer: `Linktree is trusted by all social platforms, and is even used on many 
            of Facebook, Instagram and TikToks own social media accounts! Because Linktree 
            is the original and most popular link-in-bio tool, the linktr.ee URL is a trusted,
             identifiable and familiar link that audiences feel comfy and safe clicking on.`
    },
    { 
      question: "How many links should I have on my Linktree?",
      answer: `This depends on two things. If your priority is click-throughs and conversion, we
             recommend having 3-7 links on your Linktree at once (based on our most successful creators). 
             Including too many options for your visitors slows down their course of action.That said: 
             for certain creators whose priority is display, education and showcasing (e.g. a record label
              with a library of new releases to promote, or a management company looking to showcase their 
              full roster of clients), including more than seven links fulfils their purpose perfectly.You can 
              use features on Linktree to add subheadings, sections, animation and other prioritisation methods
               to your links  so no matter how many things youve got to share, you can drive your visitors to
                whats most important, first.`
    },
    {
      question: "Yes, Linktree has a free plan.",
      answer: "Yes, Linktree has a free plan."
    },
    {
      question: "Do I need a website to use Linktree?",
      answer: `No, you dont! Linktree can act as your very own mini-website to share,
            sell and grow without any of the time and effort it takes to build and maintain 
            a regular website. You can create a design that fully reflects your personality and 
            brand in seconds, with no knowledge, skills or experience needed. If you already have a website, 
            thats great: you can add it to your Linktree.I hardly touch my website any more. I just 
            send people to my Linktree! Its a good-looking, fresh interface… so much more dynamic. I 
            can take a few minutes, update my links and put my phone away rather than spending 45 struggling 
            on WordPress.  @ashleyhopeperez`
    },
    {
      question: "Where can I download the app?",
      answer: "Find it in the App Store, and in the Google Play store!"
    },
  ];

  return (
    <div className="faq">
      <h1 id="fiveTitle">Questions? Answered</h1>
      {faqData.map((item, index) => (
        <FaqItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === index}
          onClick={() =>
            setOpenIndex(openIndex === index ? null : index)
          }
        />
      ))}
    </div>
  );
}
