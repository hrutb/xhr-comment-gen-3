let base_url ='https://jsonplaceholder.typicode.com'; 

let comment_url= `${base_url}/comments`;




const commentContainer= document.getElementById('commentContainer');
const spinner = document.getElementById('spinner');
const commentForm = document.getElementById('commentForm');


const nameControl = document.getElementById('name'); 
const emailControl = document.getElementById('email'); 
const bodyControl = document.getElementById('body'); 


const addComment= document.getElementById('addComment');
const updateComment= document.getElementById('updateComment');



function snackbar(msg,icon){ 
           swal.fire({
              title:msg,
              icon:icon,
              timer:3000
           }) 
}



function tooltip(){ 
    $(function () {
        $('[data-toggle="tooltip"]').tooltip()
        })
    }



function makeApiCall(method,url,body=null,successCb,errorCb){
       body=body ? JSON.stringify(body): null; 

       let xhr = new XMLHttpRequest() ;
           xhr.open(method, url);
           xhr.send(body);

           xhr.onload = function(){
             let res = JSON.parse(xhr.response);
            if(xhr.status>=200 && xhr.status<=299){ 
                 if(method==="GET"){
                    successCb(res);
                    tooltip() 
                   
                 } else if(method==='POST'){ 
                   let obj ={...JSON.parse(body),id:res.id}
                        successCb(obj);
                        tooltip()

                 }else if(method==='PATCH' || method==='PUT'){
                     successCb(JSON.parse(body));
                        tooltip();     
                 }else{ 
                      successCb();
                 }
            }else{ 
                 errorCb(res);         
                 
              }
      
          
           } 
           xhr.onerror = function(){ 
              errorCb(xhr)
           }

}


function createCards(arr){
     let res = ' '; 

     arr.forEach(ele=>{ 
           res +=`<div class="col-md-4 mb-4" id=${ele.id}>
                  <div class="card h-100 mb-5 mt-5">
                   <div class="card-header bg-primary"  data-toggle="tooltip" data-placement="top" title="${ele.name}">
                    <h4>Name:<span>${ele.name}</span></h4>

                    </div>
                    <div class="card-body">
                        <h4>Email:<span>${ele.email}</span></h4>
                        <h5>Comment:</h5>
                        <p>${ele.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between bg-warning">
                        <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-light">Edit</button>
                       <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>
                 </div>
              </div>
           </div>`
     })

    commentContainer.innerHTML= res ; 
}



makeApiCall('GET', comment_url,null,createCards,snackbar);






function  onSubmit(eve){
          eve.preventDefault();
        //   console.log(eve);
       let newComment = { 
         name:nameControl.value ,
         email:emailControl.value ,
         body:bodyControl.value ,
          
       }   


      makeApiCall('POST',comment_url,newComment,createSingleCard,snackbar);  
      snackbar('submited successfully..!', 'success'
      )
    }



function createSingleCard(newObj){
    let div = document.createElement('div');
       div.id= newObj.id;
        div.className = 'col-md-4 mb-4'
        div.innerHTML= ` <div class="card h-100 mb-5 mt-5">
                   <div class="card-header bg-primary" data-toggle="tooltip" data-placement="top" title="${newObj.name}">
                    <h4>Name:<span>${newObj.name}</span></h4>

                    </div>
                    <div class="card-body">
                        <h4>Email:<span>${newObj.email}</span></h4>
                        <h5>Comment:</h5>
                        <p>${newObj.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between bg-warning">
                        <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-light">Edit</button>
                       <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>
                 </div>
              </div>` 

     commentContainer.prepend(div);
 
    }






function onRemove(ele){
      let removeId= ele.closest('.col-md-4').id;
       localStorage.setItem('removeId', removeId);
      let removeUrl = `${comment_url}/${removeId}`;

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
        }).then((result) => {
        if (result.isConfirmed) {

            makeApiCall('DELETE',removeUrl,null,removeComment,snackbar);
            snackbar('deleted successfully..','success');
          }
        });
}


function removeComment(){ 
       let remove = localStorage.getItem('removeId');
            document.getElementById(remove).remove();
}


function onEdit(ele){ 
      let editId= ele.closest('.col-md-4').id;

      localStorage.setItem('editId',editId);
      let editUrl =`${comment_url}/${editId}` ;

      makeApiCall('GET',editUrl,null,editComment,snackbar);
      window.scrollTo({top:0,behavior:'smooth'});


}




function editComment(editObj){ 
               nameControl.value=editObj.name;
               emailControl.value=editObj.email;
               bodyControl.value=editObj.body;

            addComment.classList.add('d-none');
            updateComment.classList.remove('d-none');

} 


function onUpdate(){ 
  let updateId= localStorage.getItem('editId');
  let updateUrl =`${comment_url}/${updateId}`;

   makeApiCall('PATCH',updateUrl,updateObj,updateOneComment,snackbar);
   snackbar('comment updated successfully', 'success');

}


function updateOneComment(updateObj){ 
      let update = localStorage.getItem('editId');

      let card= document.getElementById(update);
        card.innerHTML=`<div class="card h-100 mb-5 mt-5">
                            <div class="card-header bg-primary" data-toggle="tooltip" data-placement="top" title="${updateObj.name}">
                                <h4>Name:<span>${updateObj.name}</span></h4>

                                </div>
                                <div class="card-body">
                                    <h4>Email:<span>${updateObj.email}</span></h4>
                                    <h5>Comment:</h5>
                                    <p>${updateObj.body}</p>
                                </div>
                                <div class="card-footer d-flex justify-content-between bg-warning">
                                    <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-light">Edit</button>
                                <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Delete</button>
                            </div>
                        </div>`
              
            addComment.classList.remove('d-none');
            updateComment.classList.add('d-none');
            
            card.scrollIntoView({block:'center',behavior:'smooth'});
            
            
}



















commentForm.addEventListener('submit', onSubmit);
updateComment.addEventListener('click',onUpdate);








