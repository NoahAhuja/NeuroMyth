// Add one object here for each card.
const cards = [
  {
    id: "our-brain-glows",
    title: "Our Brain Glows",
    metaDescription: "Do human brains emit light? Learn about ultra-weak photon emissions, what EEG studies show, and why scientists are still studying the brain's faint glow today.",
    image: "images/glow.png",
    imageAlt: "Illustration for Our Brain Glows",
    takeaway: "Our brain emits extremely faint light that is invisible to the naked eye.",
    quote: "",
    quickDescription: "Is our brain emitting light?",
    sources: [
      {
        title: "Why Does the Brain Glow?",
        url: "https://medium.com/@bill.giannakopoulos/why-does-the-brain-glow-782318d494fd",
      },
      {
        title: "5 Min Science: Your Brain Emits Biophotons",
        url: "https://www.biosourcesoftware.com/post/5-min-science-your-brain-emits-biophotons",
      },
      {
        title: "Discover: Our Brains Emit Light",
        url: "https://www.discovermagazine.com/invisible-to-the-naked-eye-our-brains-emit-light-and-we-are-learning-how-to-47861",
      },
      {
        title: "Scientific American: Your Brain Is Glowing",
        url: "https://www.scientificamerican.com/article/your-brain-is-glowing-and-scientists-cant-figure-out-why/",
      },
    ],
    description: `This is true, but the light is very faint, so faint that the naked eye can't see it.

Your brain emits a faint light called ultra-weak photon emissions (UPEs), or biophotons. This happens because brain cells use energy; excited molecules release energy when they return to their normal state. Why the brain? Because the brain uses a large share of the body's energy, it is a prime spot to study these emissions. Surprisingly, when scientists used an EEG (a test that records electrical activity in the brain through electrodes), they found no solid pattern between emissions, EEG readings, and activity. However, some correlations, such as brain waves and photon emissions when participants' eyes were closed, were present. The varied research suggests that the glow may represent different attributes of the brain, but more research is needed to understand what they are.

So why does our brain's glow even matter? First, scientists are investigating whether it could provide another noninvasive way to study energy use, metabolism, and brain activity. Secondly, some scientists speculate that biophotons could be markers of intricate signaling in the brain.`,
  },
  {
    id: "we-only-use-10-of-our-brain",
    title: "We Only Use 10% of Our Brain",
    metaDescription: "Do we really use only 10% of our brains? Explore what brain imaging and energy use reveal, and why the popular claim does not match neuroscience evidence.",
    image: "images/ten-percent.png",
    imageAlt: "Illustration for We Only Use 10% of Our Brain",
    takeaway: "The 10% claim is false. Brain activity is distributed across many regions.",
    quote: "",
    quickDescription: "Is only 10% of our brain active at any given time?",
    sources: [
      {
        title: "Scientific American",
        url: "https://www.scientificamerican.com/article/do-people-only-use-10-percent-of-their-brains/",
      },
      {
        title: "Educational Neuroscience",
        url: "https://educationalneuroscience.org.uk/wordpress/resources/neuromyth-or-neurofact/we-only-use-10-of-our-brains/",
      },
      {
        title: "Nature Scitable: We Use More Than 10%",
        url: "https://www.nature.com/scitable/blog/mind-read/lucy_is_wrong_we_use/",
      },
      {
        title: "Psychology Today: You Can't Use 100% of Your Brain",
        url: "https://www.psychologytoday.com/sg/blog/your-internet-brain/202102/you-cant-use-100-your-brain-and-s-good-thing",
      },
    ],
    description: `This myth is false.

Neuroscientific evidence shows that all parts of the brain are active over a 24-hour period, including during sleep. Brain imaging scans like fMRI, which map blood flow and oxygen levels, reveal activity across a wide range of brain regions (seen through changes in blood flow). From an evolutionary perspective, since the brain uses about 20% of the body's energy despite contributing only 2%-3% of its body weight, it is unlikely that such an expensive organ would have most of it go unused. This myth comes from people's speculation that sometimes simple tasks like sitting down do not require full brain power. While this is loosely true, the brain is continuously rewriting itself or performing unconscious activity to help us survive.

Something to consider is that scientists are still trying to figure out things about our brain. How does consciousness work? How do billions of neurons encode information? The question becomes “90% of our brain is still a scientific question,” not “only 10% is being used.”`,
  },
  {
    id: "mozart-effect",
    title: "Mozart Effect",
    metaDescription: "Can listening to Mozart make you smarter? Learn what the original study found, how long the effect lasted, and what research says about music and performance.",
    image: "images/mozart.png",
    imageAlt: "Illustration for Mozart Effect",
    takeaway: "Any boost linked to Mozart appears temporary and specific to certain tasks.",
    quote: "",
    quickDescription: "Does listening to Mozart make you temporarily smarter?",
    sources: [
      {
        title: "PubMed Central: The Mozart Effect",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1281386/",
      },
      {
        title: "BBC Future: Can Mozart Boost Brainpower?",
        url: "https://www.bbc.com/future/article/20130107-can-mozart-boost-brainpower",
      },
      {
        title: "EBSCO: The Mozart Effect",
        url: "https://www.ebsco.com/research-starters/music/mozart-effect/",
      },
    ],
    description: `Whether this is true or fiction entirely depends on the scope of the question.

In 1993, researchers Rauscher, Shaw, and Ky found that 36 college students scored higher on spatial reasoning tasks after listening to Mozart's Sonata K. 448 for 10 minutes. The boost, however, lasted for 12-15 minutes and wasn't a permanent increase in intelligence.

Further studies have shown that positive mood, engagement, and short-term arousal can temporarily improve performance on some tasks. It is not only Mozart that may affect spatial processing. Music, specifically upbeat or complex pieces, can affect dopamine and positive emotional states, which may in turn improve focus, memory, and motivation on some tasks.

Interestingly, some studies have shown that Mozart's Sonata K. 448 reduced abnormal electrical bursts between seizures. Scientists speculate this is due to the music's tempo and frontal lobe responses; however, the data is too limited to verify this effect.

Maybe this is why Mozart was such a musical genius... He listened to his own music.`,
  },
  {
    id: "the-grandmother-cell",
    title: "The Grandmother Cell",
    metaDescription: "Is there one brain cell for recognizing your grandmother? Learn about concept cells, the Jennifer Aniston example, and how networks help us recognize people.",
    image: "images/grandma.png",
    imageAlt: "Illustration for The Grandmother Cell",
    takeaway: "Specific neurons can respond to concepts, but recognition involves networks.",
    quote: "",
    quickDescription: "Is there a specific brain cell for remembering grandmothers?",
    sources: [
      {
        title: "PubMed Central: Concept Cells",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6822296/",
      },
      {
        title: "Edge: The Grandmother Cell",
        url: "https://www.edge.org/response-detail/25325",
      },
      {
        title: "ScienceDirect: Grandmother Cell",
        url: "https://www.sciencedirect.com/topics/veterinary-science-and-veterinary-medicine/grandmother-cell",
      },
    ],
    description: `Grandmother cells are kind of both fact and fiction. They land in the middle.

In literal terms, this is false. Cognitive scientist Jerry Lettvin proposed that a single neuron fires only when a person thinks about a very specific concept, object, or individual (maybe their grandma). During experiments, “concept cells” were found to fire strongly for specific celebrities or landmarks. For example, one neuron responded strongly to pictures of Jennifer Aniston but not other celebrities. However, that means losing one cell could completely destroy a memory, which is not the case.

The more modest approach leans toward ensemble coding. Patterns across many neurons come together to represent a person or idea. Additionally, specific brain regions perform designated functions, emphasizing how some neurons perform focused signals within broader networks.

Two concepts emerge: localist representation and hierarchical processing. Localist representation states that high-level concepts are stored in single units rather than being spread out. Hierarchical processing describes how neurons build meaning step by step. Lower-level neurons form simple features (colors), and they feed information to more complex neurons that create complete objects and concepts.`,
  },
  {
    id: "phrenology",
    title: "Phrenology",
    metaDescription: "Could bumps on your skull reveal your personality? Learn what phrenology claimed, how it was used, and why neuroscience rejects it as a pseudoscience.",
    image: "images/phrenology.png",
    imageAlt: "Illustration for Phrenology",
    takeaway: "Phrenology is a discredited pseudoscience, not a way to determine personality.",
    quote: "",
    quickDescription: "A person's character can be determined by the shape of their skull.",
    sources: [
      {
        title: "Ethos: Phrenology",
        url: "https://ethos.lps.library.cmu.edu/article/id/482/",
      },
      {
        title: "PubMed Central: Phrenology",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6143440/",
      },
      {
        title: "EBSCO: Phrenology",
        url: "https://www.ebsco.com/research-starters/health-and-medicine/phrenology",
      },
      {
        title: "Verywell Mind: What Is Phrenology?",
        url: "https://www.verywellmind.com/what-is-phrenology-2795251",
      },
      {
        title: "Britannica: Phrenology",
        url: "https://www.britannica.com/topic/phrenology",
      },
    ],
    description: `This is fiction. Phrenology is a discredited 19th-century pseudoscience.

Developed in the late 18th century by Joseph Gall and later supported by Johann Gaspar Spurzheim, the theory states that the brain is divided into separate organs responsible for different traits such as self-esteem, benevolence, or sublimity. Practitioners believed that when a person had a stronger trait, the brain region would grow, causing a bump in the skull. Because of this belief, examining skulls led many practitioners to feel for bumps to guess a person's personality.

Unfortunately, phrenology was frequently used to justify racism, sexism, and eugenics. It was used by prison wardens, politicians, and physicians, becoming embedded in daily life, reform, and politics. Phrenology was not only a scientific concept but also a symbol of humans' natural tendency to create hierarchies in society.

Scientists, with the help of neuroimaging, brain mapping, and ablation studies, determined that bumps in the skull do not indicate brain structures or personality traits, disproving the theory. While phrenology was not accurate at all, it served as a warning about pseudoneuroscience and fostered further research into the structure of our brain.`,
  },
];

const cardGrid = document.querySelector("#card-grid");
const learnMoreContent = document.querySelector("#learn-more-content");

async function saveFeedback(feedback) {
  const config = window.NEUROMYTH_SUPABASE;
  if (!config?.url || !config.anonKey) {
    throw new Error("Add the Supabase project URL and anon key to supabase-config.js.");
  }

  const apiBase = config.url.replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
  const response = await fetch(`${apiBase}/rest/v1/feedback`, {
    method: "POST",
    headers: {
      apikey: config.anonKey,
      Authorization: `Bearer ${config.anonKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(feedback),
  });

  if (!response.ok) {
    throw new Error(`Supabase rejected the feedback (${response.status}).`);
  }
}

async function loadVoteCounts() {
  const config = window.NEUROMYTH_SUPABASE;
  if (!config?.url || !config.anonKey) {
    throw new Error("Add the Supabase project URL and anon key to supabase-config.js.");
  }

  const apiBase = config.url.replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
  const response = await fetch(`${apiBase}/rest/v1/rpc/get_feedback_counts`, {
    method: "POST",
    headers: {
      apikey: config.anonKey,
      Authorization: `Bearer ${config.anonKey}`,
      "Content-Type": "application/json",
    },
    body: "{}",
  });

  if (!response.ok) {
    throw new Error(`Supabase could not load vote counts (${response.status}).`);
  }

  return response.json();
}

let latestVoteCountRequest = 0;

async function refreshVoteCounts() {
  const requestId = ++latestVoteCountRequest;
  const counters = document.querySelectorAll(".vote-count");
  try {
    const counts = await loadVoteCounts();
    if (requestId !== latestVoteCountRequest) {
      return;
    }

    for (const counter of counters) {
      const row = counts.find((item) =>
        item.topic_id === counter.dataset.topicId &&
        item.response_type === counter.dataset.responseType
      );
      const count = Number(row?.vote_count ?? 0);
      if (!Number.isSafeInteger(count) || count < 0) {
        throw new Error("Supabase returned an invalid vote count.");
      }
      counter.dataset.count = String(count);
      counter.textContent = `${count} ${count === 1 ? "vote" : "votes"}`;
    }
  } catch (error) {
    if (requestId !== latestVoteCountRequest) {
      return;
    }

    console.error("Could not load vote counts.", error);
    counters.forEach((counter) => {
      counter.textContent = "Unavailable";
    });
  }
}

function createCard(card) {
  const article = document.createElement("article");
  article.className = "grid-item";

  const flipper = document.createElement("div");
  flipper.className = "card-flipper";

  const front = document.createElement("div");
  front.className = "card-face card-front";

  const image = document.createElement("img");
  image.className = "card-image";
  image.src = card.image;
  image.alt = card.imageAlt;
  front.append(image);

  const content = document.createElement("div");
  content.className = "card-content";

  const title = document.createElement("h2");
  title.className = "title";
  if(card.title.length > 24){
    title.classList.add("title--long");
  }
  title.textContent = card.title;
  content.append(title);

  const buttonGroup = document.createElement("div");
  buttonGroup.className = "button-group";

  const voteStatus = document.createElement("p");
  voteStatus.className = "vote-status";
  voteStatus.setAttribute("aria-live", "polite");
  voteStatus.hidden = true;
  let hasVoted = false;

  for (const [label, className] of [
    ["Fact", "fact-button"],
    ["Fiction", "fiction-button"],
  ]) {
    const responseType = label.toLowerCase() === "fact" ? "truth" : "fiction";
    const voteOption = document.createElement("div");
    voteOption.className = "vote-option";

    const button = document.createElement("button");
    button.className = `button ${className}`;
    button.type = "button";
    button.textContent = label;
    const voteCount = document.createElement("span");
    voteCount.className = "vote-count";
    voteCount.dataset.topicId = card.id;
    voteCount.dataset.responseType = responseType;
    voteCount.dataset.count = "0";
    voteCount.setAttribute("aria-live", "polite");
    voteCount.textContent = "Loading…";
    button.addEventListener("click", async () => {
      if (hasVoted) {
        return;
      }
      buttonGroup.querySelectorAll("button").forEach((voteButton) => {
        voteButton.disabled = true;
      });
      hasVoted = true;
      latestVoteCountRequest += 1;
      const previousCount = Number(voteCount.dataset.count);
      const nextCount = previousCount + 1;
      voteCount.dataset.count = String(nextCount);
      voteCount.textContent = `${nextCount} ${nextCount === 1 ? "vote" : "votes"}`;
      voteStatus.textContent = "";
      voteStatus.hidden = true;

      try {
        await saveFeedback({
          topic_id: card.id,
          response_type: responseType,
          rating: null,
        });
        refreshVoteCounts();
      } catch (error) {
        console.error("Could not save the vote.", error);
        hasVoted = false;
        voteCount.dataset.count = String(previousCount);
        voteCount.textContent = `${previousCount} ${previousCount === 1 ? "vote" : "votes"}`;
        voteStatus.textContent = "Could not save your vote. Check the Supabase setup and try again.";
        voteStatus.hidden = false;
        buttonGroup.querySelectorAll("button").forEach((voteButton) => {
          voteButton.disabled = false;
        });
        refreshVoteCounts();
      }
    });
    voteOption.append(button, voteCount);
    buttonGroup.append(voteOption);
  }

  content.append(buttonGroup, voteStatus);

  const learnMore = document.createElement("a");
  learnMore.className = "learn-more";
  learnMore.href = window.location.protocol === "file:"
    ? `${card.id}/index.html`
    : `/${card.id}/`;
  learnMore.textContent = "Learn More";
  content.append(learnMore);

  front.append(content);

  const frontFlipButton = document.createElement("button");
  frontFlipButton.className = "flip-button";
  frontFlipButton.type = "button";
  frontFlipButton.innerHTML = "&#8635;";
  frontFlipButton.setAttribute("aria-label", "Flip card for quick information");
  frontFlipButton.addEventListener("click", () => {
    article.classList.toggle("is-flipped");
  });
  front.append(frontFlipButton);

  const back = document.createElement("div");
  back.className = "card-face card-back";

  const quickDescription = document.createElement("p");
  quickDescription.className = "quick-description";
  quickDescription.textContent = card.quickDescription;
  back.append(quickDescription);

  const flipButton = document.createElement("button");
  flipButton.className = "flip-button";
  flipButton.type = "button";
  flipButton.innerHTML = "&#8635;";
  flipButton.setAttribute("aria-label", "Flip card back");
  flipButton.addEventListener("click", () => {
    article.classList.toggle("is-flipped");
  });

  back.append(flipButton);
  flipper.append(front, back);
  article.append(flipper);
  return article;
}

function createComingSoonCard() {
  const article = document.createElement("article");
  article.className = "grid-item coming-soon-card";

  const content = document.createElement("div");
  content.className = "card-face card-front coming-soon-content";

  const title = document.createElement("h2");
  title.className = "title";
  title.textContent = "More Coming Soon!";

  const prompt = document.createElement("p");
  prompt.textContent = "Want to help?";

  const formLink = document.createElement("a");
  formLink.className = "learn-more";
  formLink.href = "https://docs.google.com/forms/d/e/1FAIpQLSdpN-FVBvMjL9C0GSqTV8DKl9_6cKB4VapaGjfQNlbR_vwdaw/viewform?usp=header";
  formLink.target = "_blank";
  formLink.rel = "noopener noreferrer";
  formLink.textContent = "Fill this form to submit your idea!";

  const details = document.createElement("p");
  details.textContent = "Details are in the form.";

  content.append(title, prompt, formLink, details);
  article.append(content);
  return article;
}

if (cardGrid) {
  for (const card of cards) {
    cardGrid.append(createCard(card));
  }
  cardGrid.append(createComingSoonCard());
  if (window.location.protocol === "file:") {
    document.querySelectorAll(".topic-navigation a").forEach((link) => {
      link.href = `${link.getAttribute("href").replace(/^\/|\/$/g, "")}/index.html`;
    });
  }
  refreshVoteCounts();
}

if (learnMoreContent) {
  const cardId = document.body.dataset.topicId ||
    new URLSearchParams(window.location.search).get("card");
  const card = cards.find((item) => item.id === cardId);
  const title = document.querySelector("#learn-more-title");
  const description = document.querySelector("#learn-more-description");
  const metaDescription = document.querySelector('meta[name="description"]');
  const canonical = document.querySelector('link[rel="canonical"]');
  const takeaway = document.querySelector("#learn-more-takeaway");
  const quote = document.querySelector("#learn-more-quote");
  const sourceList = document.querySelector("#learn-more-sources");
  const ratingSection = document.querySelector("#rating-section");
  const ratingForm = document.querySelector("#rating-form");
  const ratingStatus = document.querySelector("#rating-status");

  if (card) {
    ratingSection.hidden = false;
    document.title = `${card.title} | NeuroMyth`;
    metaDescription.content = card.metaDescription;
    if (canonical) {
      canonical.href = `https://neuromyth.netlify.app/${card.id}/`;
    }
    title.textContent = card.title;
    description.textContent = card.description;
    takeaway.textContent = card.takeaway;
    sourceList.replaceChildren();
    for (const item of card.sources ?? []) {
      const sourceCard = document.createElement("article");
      sourceCard.className = "source-card";

      const sourceTitle = document.createElement("h3");
      sourceTitle.textContent = item.title;

      const sourceLink = document.createElement("a");
      sourceLink.className = "source-link";
      sourceLink.href = item.url;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      sourceLink.textContent = `Go to ${item.title}`;

      sourceCard.append(sourceTitle, sourceLink);
      sourceList.append(sourceCard);
    }
    sourceList.hidden = sourceList.childElementCount === 0;
    quote.textContent = card.quote;
    quote.parentElement.hidden = !card.quote;

    const ratingSubmit = ratingForm.querySelector('button[type="submit"]');
    ratingForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      ratingSubmit.disabled = true;
      ratingStatus.textContent = "Saving rating…";

      try {
        await saveFeedback({
          topic_id: card.id,
          response_type: "rating",
          rating: Number(new FormData(ratingForm).get("rating")),
        });
        ratingStatus.textContent = "Thanks! Your rating was saved.";
      } catch (error) {
        console.error("Could not save the rating.", error);
        ratingStatus.textContent = "Could not save your rating. Check the Supabase setup and try again.";
      } finally {
        ratingSubmit.disabled = false;
      }
    });
  } else {
    document.title = "Topic not found | NeuroMyth";
    metaDescription.content = "This NeuroMyth topic could not be found. Return to the homepage to explore sourced explanations of common brain myths and what neuroscience says about them.";
    if (canonical) {
      canonical.href = "https://neuromyth.netlify.app/learn-more.html";
    }
    title.textContent = "Topic not found";
    description.textContent = "This topic could not be found.";
    takeaway.parentElement.hidden = true;
    sourceList.replaceChildren();
    sourceList.hidden = true;
    quote.textContent = "";
    quote.parentElement.hidden = true;
  }
}
