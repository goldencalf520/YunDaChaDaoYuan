const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const courseContent = {
  beginner: {
    index: "01 / INTRODUCTORY EXPERIENCE",
    type: "入门体验",
    title: "一盏茶的开始",
    intro: "为初次接触茶道的你准备。从认识一片叶子，到亲手完成一席简单而从容的冲泡，建立属于自己的品饮基础。",
    audience: "茶道零基础者、希望系统入门的爱茶者",
    format: "小班体验 · 理论与实操结合",
    outline: [
      "茶的起源与六大茶类：从一片叶子读懂茶",
      "基础器物认知：盖碗、壶、杯与茶席的使用",
      "水温、投茶量与出汤：掌握一杯好茶的基本变量",
      "行茶礼序：从入席、奉茶到品饮的基本礼仪",
      "一席练习：独立完成一次日常茶席",
    ],
  },
  ceremony: {
    index: "02 / SYSTEMATIC STUDY",
    type: "系统研习",
    title: "茶艺修习课",
    intro: "以茶类、技法与审美为主线，循序建立稳定的冲泡能力与茶席表达。适合希望进一步深入研习茶道的人。",
    audience: "已具备基础冲泡经验的茶友",
    format: "阶段研习 · 主题讲授与反复练习",
    outline: [
      "六大茶类品鉴：香气、滋味与叶底的辨识方法",
      "冲泡技法进阶：不同茶类的水温、节奏与器皿选择",
      "茶汤表达：练习稳定呈现一杯茶的层次",
      "茶席美学：席面、器物、花与空间的关系",
      "主题茶会实践：设计并完成一场小型茶会",
    ],
  },
  lifestyle: {
    index: "03 / LIFESTYLE GATHERING",
    type: "生活雅集",
    title: "茶意生活课",
    intro: "将茶放回四时与日常。以时令茶会为线索，融合香事、花艺与器物之美，在松弛的共处中体会茶意生活。",
    audience: "喜爱东方生活美学与文化雅集的人",
    format: "主题雅集 · 当季内容不定期更新",
    outline: [
      "时令选茶：顺应四季，感受不同茶汤的气息",
      "茶席中的一枝花：基础花器与插花构成",
      "香与茶：闻香、用香及其与品饮的呼应",
      "日常器物美学：用手边之物布置一席茶",
      "茶会共饮：围坐、分享与记录属于当下的感受",
    ],
  },
};

const courseDialog = document.querySelector(".course-dialog");
const dialogTitle = document.querySelector("#course-dialog-title");
const dialogIndex = document.querySelector("#course-dialog-index");
const dialogType = document.querySelector("#course-dialog-type");
const dialogIntro = document.querySelector("#course-dialog-intro");
const courseAudience = document.querySelector("#course-audience");
const courseFormat = document.querySelector("#course-format");
const courseOutline = document.querySelector("#course-outline");

document.querySelectorAll(".course-open").forEach((button) => {
  button.addEventListener("click", () => {
    const course = courseContent[button.dataset.course];
    dialogIndex.textContent = course.index;
    dialogType.textContent = course.type;
    dialogTitle.textContent = course.title;
    dialogIntro.textContent = course.intro;
    courseAudience.textContent = course.audience;
    courseFormat.textContent = course.format;
    courseOutline.replaceChildren(
      ...course.outline.map((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        return listItem;
      }),
    );
    courseDialog.showModal();
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => {
  courseDialog.close();
});

document.querySelector(".dialog-contact")?.addEventListener("click", () => {
  courseDialog.close();
});
