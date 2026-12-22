---
layout: title
variant: section
section: Media
---

# Media

Pictures keep their shape and fill the header width; no decorative frames

---
layout: media
section: Media
subsection: Figure
day: Merged
---

::heading::

# Python’s Growth

::visual::

<img src="/images/figure.svg" alt="A placeholder chart">

::caption::

One image or diagram under the headline, as wide as the room allows.

---
layout: media
variant: split
section: Media
subsection: Figure with Text
day: Existing
---

::heading::

# Flask Pages

::default::

- One route returns one page
- The page is a template filled with data
- The browser shows the HTML it gets back

::visual::

<img src="/images/flask-list.png" alt="The Flask employee list page">

---
layout: default
section: Media
subsection: Annotated Screenshot
day: New
---

# The Employee App

<AnnotatedImage :width="480" :markers="[{ x: 14, y: 26 }, { x: 74, y: 58 }]">
<template #image><img src="/images/lab-employee.png" alt="The employee app window"></template>

1. Pick an employee from the list
2. Type the days and press a button

</AnnotatedImage>

---
layout: media
section: Media
subsection: Window Frame, App
day: Merged
---

::heading::

# App Window

::visual::

<WindowFrame title="Leave Tracker" width="large">
<img src="/images/lab-employee.png" alt="The employee app window">
</WindowFrame>

---
layout: media
section: Media
subsection: Window Frame, Browser
day: Merged
---

::heading::

# Browser Window

::visual::

<WindowFrame url="localhost:5000/employees" width="large">
<img src="/images/flask-list.png" alt="The Flask employee list page">
</WindowFrame>

---
layout: media
section: Media
subsection: Video
day: Existing
---

::heading::

# How Computers Work

::visual::

<LessonVideo video="dQw4w9WgXcQ" title="A video still">
<img src="/images/video-still.svg" alt="">
</LessonVideo>

---
layout: default
section: Media
subsection: Image Pair
day: New
---

# Before and After Styling

<ImagePair :captions="['Plain HTML', 'With base.css']">
<template #left><img src="/images/plain-page.png" alt="The page without styles"></template>
<template #right><img src="/images/styled-page.png" alt="The page with base.css"></template>
</ImagePair>

---
layout: default
section: Media
subsection: Logo Row
day: New
---

# Tools Used by Python Teams

<LogoRow :height="40">
<img src="/images/logo-1.svg" alt="Relay">
<img src="/images/logo-2.svg" alt="Northwind">
<img src="/images/logo-3.svg" alt="Quill">
<img src="/images/logo-4.svg" alt="Atlas">
</LogoRow>

---
layout: default
section: Media
subsection: Resource Link
day: Existing
---

# Course Files

<ResourceLink href="https://github.com/tpen098/python-bootcamp" label="Course repository" address="github.com/tpen098/python-bootcamp" />

---
layout: default
section: Media
subsection: Bar Chart
day: New
---

# Time to Download 3 Pages

<BarChart unit="s" :bars="[{ label: 'One by one', value: 3 }, { label: 'Threads', value: 1.2, highlight: true }, { label: 'Processes', value: 1.1 }]" />
