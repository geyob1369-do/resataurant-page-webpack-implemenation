const info = [
    {
        story: "Abebe's Dining is a welcoming Ethiopian restaurant where guests can enjoy authentic local cuisine, traditional flavors, and freshly prepared meals in a warm and comfortable atmosphere.",

        philosophy: "We believe good food brings people together. Our philosophy is to preserve Ethiopian culinary traditions, use fresh ingredients, serve every guest with genuine hospitality, and make every dining experience memorable.",

        contact_us: "Visit us for a taste of Ethiopia. Email: info@abebesdining.com | Phone: +251 911 234 567 | Location: Ethiopia",

        opening_hrs: "Monday - Saturday: 8:00 AM - 10:00 PM | Sunday: 9:00 AM - 9:00 PM"
    }
];

const content = document.querySelector("#content");
const about_btn = document.querySelector("#about-btn")

about_btn.addEventListener("click",()=>{
    content.innerHTML = '';
    
    info.forEach(info=>{
    const storyCard = document.createElement("div")
    const storyHeading = document.createElement('h2')
    const storyText = document.createElement("p");
    storyText.textContent = info.story
    storyHeading.textContent =`Our story`
    storyCard.append(storyHeading,storyText)
    

    const philosophyCard = document.createElement("div")
   const philosophyHeading = document.createElement("h2");
   const philosophyText = document.createElement("p");

   philosophyText.textContent = info.philosophy;
   philosophyHeading.textContent ='Our philosophy';
   philosophyCard.append(philosophyHeading,philosophyText)


    const visitCard = document.createElement("div");
    const visitHeading = document.createElement("h2");
    const visitText = document.createElement("p");
    visitHeading.textContent = 'Visit & Contact us'

    visitText.textContent=info.contact_us
    visitCard.append(visitHeading,visitText)

    const open_hr_Card = document.createElement("div");
    const open_hr_Heading = document.createElement("h2");
    const open_hr_Text = document.createElement("p");
    open_hr_Heading.textContent = 'open_hr_ & Contact us'

    open_hr_Text.textContent=info.opening_hrs
    open_hr_Card.append(open_hr_Heading,open_hr_Text)

    

    content.append(storyCard,philosophyCard,visitCard,open_hr_Card)

    })




})