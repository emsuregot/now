/* ==========================================================================
   Your Now page. The newest entry is the page. Older ones are kept underneath as
   "Earlier", each in a box that opens on click.

   To update Now: copy a block, put it at the TOP of "entries", and write what is true now.
   You don't need to move the old text, it drops into "Earlier" by itself.

     date   year-month-day (the newest date is shown as "Updated ...")
     time   optional, like "14:30"
     title  optional. Shown on older entries, for example "Exam season".
     id     optional, a name for the entry's own link (now.jeffnet.blog/#exam-season).
            Without one, the date is used (#2026-12-01).
     body   written like a blog post: ## headings, - bullets, [links](https://...), images.
            Links to your blog pages, like [music](#/music), work too.
   ========================================================================== */

const nowPageSettings = {
  title: "Now",
  intro: "What I'm up to right now. Inspired by the /now movement."
};

const nowFeed = {
  page: "now",
  title: "Now",
  updated: "2026-12-16",
  entries: [
    {
      date: "2026-12-16",
      time: "22:05",
      title: "busy for my exam dude",
      body: `this fuckin whole week is just a pure mess. I will continue it after christmas probably and whats up with the doomsday plan bro?

my [exam routine](https://notes.jeffnet.blog/r45q7h6y)`
    },
    {
      date: "2026-12-12",
      time: "21:46",
      title: "improving the web",
      body: `brainstorming ideas on how to improve the site and also studying a lot my exams are here 😭

you can see the pre-release ideas here : [ideas](https://notes.jeffnet.blog/ubuvhc6y)`
    },
    {
      date: "2026-12-11",
      time: "23:42",
      title: "added favicon",
      body: `added favicon to the site. 

read more : [favicon](https://notes.jeffnet.blog/biu443yh)`
    },
    {
      date: "2026-12-11",
      time: "10:01",
      title: "notes",
      body: `i am adding one new notes thing where i can share my notes and also add more things to the blogs as it can redirect to the notes for some smaller explaination type.`
    },
    {
      date: "2026-12-08",
      time: "10:36",
      title: "Working on a weekly thing",
      body: `I was thinking of doing a weekly something like a blog or an article or a story weekly. If anyone of you are reading, it means a lot!, say [hi to me](https://jeffnet.blog/#/contact).

Please let me know what do you think.
or drop your suggestions on the [discord](https://discord.gg/5DxXADgf2N) .

peace.`
    },
    {
      date: "2026-12-07",
      time: "11:03",
      title: "watching movies",
      id: "watching-movies",
      body: `Watching a movie called **Project X**. 
- I will get my camrecorder by tmrw so yes, hell exciteddd`
    },
    {
      date: "2026-12-03",
      time: "14:33",
      title: "idle",
      id: "idle",
      body: `Writing blogs and making it more smoother.`
    },
    {
      date: "2026-12-01",
      time: "11:40",
      title: "Working on illustrations and banners",
      id: "illustrations and banners",
      body: `

- Writing a [blog](#/writing) post about the website, and how it is made.
- Working on banners and illustrations for each page.
- changed the [now](#/now) page to a feed of updates, so that you can see what i am working on and what i have done.
- The [changelog](#/changelog) page is now live, where you can see all the updates i have made to the website.
`
    },
    {
      date: "2026-12-01",
      title: "New features and updates",
      id: "new-features",
      body: `


## Working on
- changelog page.
- Working on illustrations.

## New!
- Check out blog posts, you can comment on them using github account.
- You can check out my [wallpaper](https://jeffnet.blog/index.html#/photos/hmg2hl) now.
- Added a [bookmarks](#/bookmarks) page, where i will be adding the sites i like and use frequently.
- Added a beautiful mp4 video on the home page.
- Check out the [wishlist](#/wishlist) page, where i will be adding the things i want to buy in the future.



![](https://i.ibb.co/m5QJNbLz/Untitled-Artwork-7.png)

## What's next?
- adding a changelog page, so that you can see the updates i make to the website.

I have added most of the illustrations i did in minutes, tho in [photos](#/photos), the pictures are **not mine**. I have saved all the links of the pictures i have used in the website, will probably look after some fast image hosting website and then put the images i clicked. I will try to add more of my illustrations in the future.

![unknown](https://i.pinimg.com/736x/a1/d3/f9/a1d3f9ecc8ed1fce033e33c0a5e11382.jpg)

## Just chilling

Sitting idle or probably listening to [music](#/music)

https://i.ibb.co/JWPR3qPf/Untitled-Artwork-8.png
`
    }
  ]
};
