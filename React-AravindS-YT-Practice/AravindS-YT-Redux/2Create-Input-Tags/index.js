import { createStore } from "./redux.js";
/*
Redux state :
{
tags:[{tagId:2773, text:"javascript"}] 
}
*/

const primaryKeyBuilder = () => {
  var key = 0;
  return () => key++;
};

const pkInstance = primaryKeyBuilder();

const reducer = (state = { tags: [] }, action) => {
  if (action.type === "add") {
    // adds a new tag into the state
    // actio.payload = { tagID : 157, text : "Javescript"}
    return { tags: [...state.tags, action.payload] };
  }
  if (action.type === "remove") {
    // removes a given tag from the store.

    const tagId = action.payload;
    const newTags = state.tags.filter((tag) => tag.tagId !== tagId);
    return { tags: newTags };
  }

  return state;
};

const store = createStore(reducer);

/*
HTML elements extraction
*/

const tagInput = document.getElementById("tag-input");
const tagsContainer = document.getElementById("tags");

tagInput.addEventListener("keyup", (e) => {
  const tagValue = tagInput.value.trim();
  if ((e.key === "Enter" || e.key === ",") && tagValue) {
    store.dispatch({
      type: "add",
      payload: { tagId: pkInstance(), text: tagValue },
    });
    tagInput.value = "";
  }
});

const createTagElement = (tag) => {
  //  <div class="tag">
  //       <span>Javascript</span>
  //       <span class="material-icons close-btn">close</span>
  //     </div>
  const tagContainer = document.createElement("div");
  tagContainer.classList.add("tag");
  const text = document.createElement("span");
  text.innerText = tag.text;
  const closeIcon = document.createElement("span");
  closeIcon.innerText = "close";
  closeIcon.classList.add("material-icons", "close-btn");

  closeIcon.addEventListener("click", (e) => {
    store.dispatch({ type: "remove", payload: tag.tagId });
  });

  tagContainer.append(text, closeIcon);
  return tagContainer;
};

const renderTags = () => {
  tagsContainer.innerHTML = "";
  const { tags } = store.getState();
  tags.forEach((tag) => {
    const tagElement = createTagElement(tag);
    tagsContainer.appendChild(tagElement);
  });
};

store.subscribe(renderTags);
