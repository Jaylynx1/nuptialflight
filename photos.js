/*
  SLIDESHOW PHOTOS
  ----------------
  The four photo frames take turns showing photos from this list, one frame
  changing at a time, and the same photo is never in two frames at once.
  The first four photos are the ones visitors see first.

  To add a photo: upload it next to index.html, then add a line like
     { src: "photo-12.jpg", face: [50, 35], alt: "Short description" },
  - src:  the file name (case-sensitive).
  - face: where the faces are, as [% from left, % from top] of the photo.
          The site uses this to keep faces in view in every frame shape.
          [50, 35] is a good default for most portraits.
  - alt:  a short description for screen readers.
  A plain name like "photo-12.jpg", also works (it is centred).
*/
window.WEDDING_PHOTOS = [
  { src: "photo-01.jpg", face: [43, 30], alt: "Caesar and Sally in front of a white arch, her hand on his shoulder" },
  { src: "photo-02.jpg", face: [50, 30], alt: "Caesar and Sally holding hands and smiling at each other" },
  { src: "photo-03.jpg", face: [47, 34], alt: "Caesar kissing Sally on the cheek" },
  { src: "photo-05.jpg", face: [48, 33], alt: "Caesar and Sally sitting together, smiling" },
  { src: "photo-06.jpg", face: [43, 30], alt: "Sally in a red dress embracing Caesar" },
  { src: "photo-07.jpg", face: [38, 33], alt: "Caesar and Sally in a close embrace" },
  { src: "photo-08.jpg", face: [42, 42], alt: "Caesar and Sally sitting close on a sofa" },
  { src: "photo-09.jpg", face: [56, 43], alt: "Sally in a red dress seated, Caesar standing beside her" },
  { src: "photo-10.jpg", face: [52, 34], alt: "Sally looking up at Caesar on the sofa" },
  { src: "photo-11.jpg", face: [49, 45], alt: "Caesar and Sally seated, smiling at each other" },
  { src: "photo-12.jpg", face: [62, 38], alt: "Caesar taking Sally's hand as she smiles in surprise" },
  { src: "photo-13.jpg", face: [51, 32], alt: "Sally seated on a sofa with Caesar leaning in behind her" },
];

// Seconds between changes. One frame changes at a time, so each frame
// keeps a photo for about (this number x 4) seconds.
window.SLIDE_SECONDS = 1.7;
