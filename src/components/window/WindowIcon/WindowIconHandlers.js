const handleOpen = (component) => {
  if (component.clickCount >= 2) component.clickCount = 0;

  if (component.clickCount === 0) {
    let windowContainer;

    if (component.hasAttribute("system-app")) {
      const page = document.documentElement.querySelector("home-page");
      windowContainer = page
        .shadowRoot
        .querySelector(`#${component.getAttribute("window")}`)
    } else {
      windowContainer = component
        .getRootNode()
        .querySelector(`#${component.getAttribute("window")}`)
    }

    windowContainer.style.display = "block";
    windowContainer.style.zIndex = 10;
    windowContainer.setAttribute("focused", "");

    let titleBar;

    if (component.hasAttribute("app")) {
      const actualWindow = 
        windowContainer
          .shadowRoot
          .querySelector("window-container")

      actualWindow.style.display = "block";
      actualWindow.style.zIndex = 10;

      titleBar = windowContainer
        .shadowRoot
        .querySelector("window-container")
        .shadowRoot
        .querySelector('slot[name="title-bar"]')
        .assignedElements()[0];

    } else {
      titleBar = windowContainer
        .shadowRoot
        .querySelector('slot[name="title-bar"]')
        .assignedElements()[0];
    }

    titleBar
      .shadowRoot
      .querySelector(".title")
      .style.color = "#000000";
  }
};

const handleIconFocus = (component) => {
  component.clickCount++;

  component.shadowRoot
    .querySelector(".title")
    .style.backgroundColor = `
      ${component.clickCount === 1 ? '#000000' : '#ffffff'}
    `;

  component.shadowRoot
    .querySelector(".title")
    .style.color = `
      ${component.clickCount === 1 ? '#ffffff' : '#000000'}
    `;
};

const handleIconUnfocus = (component, e) => {
  const insideIcon = e.composedPath().includes(component);

  if (!insideIcon) {
    if (component.clickCount > 0) component.clickCount--;

    component.shadowRoot
      .querySelector(".title")
      .style.backgroundColor =  '#ffffff';

    component.shadowRoot
      .querySelector(".title")
      .style.color = '#000000';
  }
};

export { handleOpen, handleIconFocus, handleIconUnfocus };
