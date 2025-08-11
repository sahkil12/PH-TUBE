// category load section part code start ---
const loadCategory = () => {

    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
        .then((res) => res.json())
        .then((data) => displayCategory(data.categories))
        .catch((err) => console.log('ERROR', err));
}

// display category section --

const displayCategory = (categories) => {

    const btnDivContainer = document.getElementById("dynamic-btn");

    categories.forEach((category) => {

        const btnContainer = document.createElement("div");
        btnContainer.innerHTML = `

        <button  id="btn-${category.category_id}" onclick ="loadVideoCategory(${category.category_id})" class="btn bg-gray-100 border-gray-300 rounded-md py-6 px-7 font-semibold category-btn">
        ${category.category}</button>

        `
        btnDivContainer.append(btnContainer)

    });
}

loadCategory();

// category load section part code end ---



// load and display video section part start---

const loadVideo = (searchValue = "") => {

    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchValue}`)
        .then((res) => res.json())
        .then((data) => displayVideo(data.videos))
        .catch((err) => console.log('ERROR', err));
}

const displayVideo = (videos) => {

    // console.log (videos);
    const mainCardContainer = document.getElementById("card-container");
    
    mainCardContainer.innerHTML =""
    
   if(videos.length==0){
    document.getElementById("card-container").classList.remove("grid")
    mainCardContainer.innerHTML = `
    <div class="flex flex-col gap-6 justify-center items-center h-[500px]">
            <img class ="w-[150px]" src="assest/Icon.png" alt="">
            <h2 class="text-4xl font-extrabold text-center md:w-2/6">Oops!! Sorry, There is no content here</h2>
        </div>

    `
    return;
   }
   else{
     document.getElementById("card-container").classList.add("grid")
   }
   

    
    videos.forEach((video) => {
       
        const cardDiv = document.createElement("div");
        cardDiv.classList = ("card border-[1px] border-gray-200 shadow-md");
        cardDiv.innerHTML = `
        
        <figure class="relative">
                <img class ="object-cover rounded-sm w-full h-[220px]" src=${video.thumbnail} />

                ${video.others.posted_date?.length == 0 ? "" : `<span class="bg-black absolute right-2 bottom-2 text-white text-sm font-medium rounded-md p-1"> ${getTime(video.others.posted_date)} </span>`}

            </figure>
            <div class="flex px-2 py-6 gap-5">
                
                 <div class="">
                       <img class="rounded-full object-cover w-10 h-10 " src="${video.authors[0].profile_picture}" alt="">

                </div>

    <div class="">
    
     <h2 class="font-bold text-xl">${video.title}</h2>
   <div class="flex gap-1 mt-1 justify-start items-center ">
    <h3 class="text-gray-600 font-medium">${video.authors[0].profile_name}</h3>
    ${video.authors[0].verified === true ? ` <img class ="w-6" src="https://img.icons8.com/?size=48&id=D9RtvkuOe31p&format=png" alt="">` : ""}
   
   </div>
   <h2 class="font-medium text-gray-500">${video.others.views} views</h2>

    </div>   

                </div>
                <button onclick ="loadCategoryDetails('${video.video_id}')" class="btn border-none">Details</button>
            </div>

        `
        mainCardContainer.append(cardDiv);
    })
}

loadVideo()

// load and display video section part end---



// video duration time set uo part start---

const getTime = (time) => {

    const hour = parseInt(time / 3600);
    let remainingSecond = time % 3600;
    const minute = parseInt(remainingSecond / 60);
    remainingSecond = remainingSecond % 60;

    return `${hour}hrs ${minute}mnt ${remainingSecond}sec ago`;

}

// video duration time set uo part end---

// category based video show and button color remove section start ---
function removeActiveStyle(){

   const categoryBtn = document.getElementsByClassName("category-btn");

   for(let btn of categoryBtn){
    btn.classList.remove("active")
   }
}

const loadVideoCategory = (categoryId)=>{

    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${categoryId}`)
    .then((res)=> res.json())
    .then((data) =>{
        const activeBtn = document.getElementById(`btn-${categoryId}`);
        // remove button active class-

        removeActiveStyle();

        // add button active class
        activeBtn.classList.add('active')
        displayVideo(data.category); 
    })
    .catch((err)=> console.log('ERROR', err));
}

// category based video show and button color remove section end---



// load video details with button in card part start ----

const loadCategoryDetails =async (videoId)=>{
    
    const res = await fetch(`https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`);
    const data = await res.json();
   displayCategoryDetails(data.video)
  
}

const displayCategoryDetails = (video)=>{

    const modalDetailsContent = document.getElementById("modal-content");

     modalDetailsContent.innerHTML=`
    
    <img class="h-[450px] object-cover w-full" src="${video.thumbnail}" alt="">

    <h4 class="mt-3">${video.description}</h4>
  
    `   
    document.getElementById("show-modal-container").showModal();
}
// load video details with button in card part end ----


 document.getElementById("search-value").addEventListener("keyup",(e)=>{
    loadVideo(e.target.value);
 })


 const getViewNumber =(viewString)=>{

    let number = parseFloat(viewString);
    if(viewString.includes("K")){

        number = number * 1000;
    }
    if(viewString.includes("M")){
        
        number*1000000;

    }
    return number;
 }


 document.getElementById("sort-btn").addEventListener("click",()=>{

    fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
    .then(res => res.json())
    .then(data =>{

        const shortVideos = data.videos.sort((a,b)=>{

            return getViewNumber(a.others.views) -  getViewNumber(b.others.views)
        });

        displayVideo(shortVideos);
    })
    .catch(err => console.log('ERROR', err));

 })