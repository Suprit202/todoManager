//Loade Page Function
function loadPage(page_name) {
  $.ajax({
    method:'get',
    url:`../../public/pages/${page_name}`,
    success:(res)=>{
      $("section").html(res);
    }
  })  
}

//Load dashboard
function loadDashBoard() {
  if($.cookie('userid')) {
    $.ajax({
      method:'get',
      url:`../../public/pages/user_dashboard.html`,
      success:(res)=>{
        $("section").html(res);
        $("#lblUser").html($.cookie('userid'))
        $.ajax({
          method:'get',
          url:`http://127.0.0.1:5200/appointments/${$.cookie('userid')}`,
          success:(appointments =>{
            appointments.map(appointment => {
            $(`<div class="alert alert-success alert-dismissible">
                  <h2>${appointment.title}</h2>
                  <p> ${appointment.description} </p>
                  <div class="bi bi-calendar"> ${appointment.date.slice(0, appointment.date.indexOf("T"))}</div>
                  <div class="mt-3">
                    <button value=${appointment.appointment_id} id = "btnEdit" class="bi bi-pen-fill btn btn-warning m-x2"></button>
                    <button value=${appointment.appointment_id} id = 'btnDelete' class="bi bi-trash btn btn-danger m-x2"></button>
                  </div>
                </div>`).appendTo("#appointments");
            })
          })
        })
      }
    })
  }
  else{
    $.ajax({
      method:'get',
      url:`../../public/pages/${page_name}`,
      success:(res)=>{
        $('section').html(res);
      }
    })
  }
}


//main logic
$(function(){

  //Load Home PAge
  loadPage("home.html");

  //New User button Click - on home
  $(document).on('click','#btnNewUser',()=>{
    loadPage("new_user.html");
  })

  //SignIn Buttoj Click - on home
  $(document).on("click","#btnSignIn",()=>{
    loadPage("user_login.html")
  })

  //Register Button Click - Post Data to Users
  $(document).on("click","#btnRegister",()=>{

     var user = {
     user_id : $("#user_id").val(),
     user_name: $("#user_name").val(),
     password: $("#password").val(),
     mobile: $("#mobile").val()
    }

    $.ajax({
      method:'post',
      url:`http://127.0.0.1:5200/register-user`,
      data: user,
      success:()=>{
        loadPage("user_login.html")
        alert(`User Registered`);
      }
    })
  })

  //SignIn Button Click - on log in page
  $(document).on("click","#btnLogin",()=>{

     var user_id = $("#user_id").val();

    $.ajax({
      method:'get',
      url:`http://127.0.0.1:5200/user/${user_id}`,
      success:(userDetails)=>{
        if(userDetails)
        {
          if ($('#password').val()===userDetails.password) {
            $.cookie('userid',$("#user_id").val());
            loadDashBoard();
          } else {
            alert(`Invalid Password`)
          }
        }
        else{
          alert(`user not found !!!`)
        }
      }
    })
  })

  //New Appointment
  $(document).on('click',"#btnNewAppointment",()=>{
    loadPage('add_appointment.html');
  })

  //Appointment Button Click - Post Data to Appointment
  $(document).on("click","#btnAdd",()=>{

  var appointment = {
    appointment_id : $('#appointment_id').val(),
    title: $('#title').val(),
    description: $('#description').val(),
    date: $('#description').val(),
  }


    $.ajax({
      method:'post',
      url:`http://127.0.0.1:5200/add-appointment/${$.cookie('userid')}`,
      data: appointment,
      success:()=>{
        loadDashBoard();
        alert(`Appointment Added Successfully!!!`);
      }
    })
  })
  
  //on click cancel
  $(document).on("click", "#btnCancel",()=>{
    loadDashBoard();
  })


  //On click edit
  $(document).on('click',"#btnEdit",(e)=>{

    loadPage("edit_appointment.html");
    $.ajax({
      method: "get", 
      url: `http://127.0.0.1:5200/appointment/${e.target.value}`,
      success: (appointment=>{
          $("#appointment_id").val(appointment.appointment_id),
          $("#title").val(appointment.title),
          $("#description").val(appointment.description),
          $("#date").val(appointment.date.slice(0, appointment.date.indexOf("T")))
          sessionStorage.setItem("appointment_id", appointment.appointment_id);
      })
    })
  })

  //Dashbord edit cancel button
  $(document).on("click", "#btnEditCancel",()=>{
    loadDashBoard();
  })
  
  //save click
  $(document).on("click", "#btnSave", (e)=>{

    var appointment = {
         appointment_id : $("#appointment_id").val(),
         title: $("#title").val(),
         description: $("#description").val(),
         date: $("#date").val(),
        //  user_id: $.cookie("userid")
    }
    
    $.ajax({
      method:"put",
      url: `http://127.0.0.1:5200/edit-appointment/${sessionStorage.getItem("appointment_id")}`,
      data: appointment,
      success:()=>{
        alert('Appointment Updated Successfully.');
        loadDashBoard();
      }
    })
  })

  //Delete appointment
  $(document).on("click", "#btnDelete",(e)=>{

    var choice = confirm('Are you sure? Want to Delete?');
  
    if(choice === true){
      $.ajax({
          method: "delete", 
          url: `http://127.0.0.1:5200/delete-appointment/${e.target.value}`,
          success:()=>{
              alert('Appointment Deleted..');
              loadDashBoard();
          }
      })
    }
  });

  $(document).on('click','#btnSignout',()=>{
    const choice = confirm(`Are you really want sign out?`);
    if(choice === true)
    {
      loadPage("user_login.html");
    }
    
  })

  console.log(`Server is live !!!`);
})