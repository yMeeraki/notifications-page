# Notifications Page

My solution to the Notifications page challenge on [Frontend Mentor](https://www.frontendmentor.io/). The design comes from Frontend Mentor; this is a React implementation of it.

<!-- Add a screenshot here: ![Notifications page](./screenshot.png) -->

## Links

- Code: https://github.com/yMeeraki/notifications-page
- Live site: _add after deploying_

## Features

- Unread notifications are highlighted and marked with a dot
- Click a notification to mark it as read
- Mark all notifications as read in one action
- Unread count updates as notifications are read
- Hover states for names, links and actions

## Built with

- React
- Vite
- CSS

## What I practised

- Rendering a list from data
- Managing read and unread state with `useState`
- Passing data and click handlers between components
- Breaking the UI into `Header` and `Notification` components

## A bug I fixed

My `Header` component returned `<Header>` instead of the HTML `<header>` element. In JSX, capitalised tags are React components, so it kept rendering itself and the page stayed blank.

## Run locally

```bash
git clone https://github.com/yMeeraki/notifications-page.git
cd notifications-page
npm install
npm run dev
```

## Possible improvements

- Check keyboard access for every clickable item
- Test the layout at 375px and 320px
- Add tests for marking one and all notifications as read

