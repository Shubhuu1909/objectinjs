function login(username,password)
{

    console.log("log in attemped")
      return  new  Promise((resolve, reject)=>{
        setTimeout(()=>{
            if (username == "shubhu1909" && password == "s1234")
            {
                console.log("log in sucess",username);
                resolve({
                    userid: 100,
                    username: "username",
                    tokenn: "nsta201"
                });
            }
            else
            {
                reject(" invalid user name ,..log in failed...")
            }

        },2000)
    })
}



function profilefetch(userid)
{
    console.log("fetching profile  details ...", userid)
     return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if (userid)
            {
                console.log("profilefetch succfully")
                resolve({
                    bio:"king is not king",
                    profile_dp :"no profile match",
                    followers : 10000,
                    following:200


                }
               )

            }
            else
            {
                reject("sorry its not correct")

            }},2000)

    })
}

function userfriendsdata(followers)
{
    console.log("total friends ...", followers)
     return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if (followers)
            {
                console.log("frinds list  fetch succfully")
                resolve({
                    user1:"aj",
                    profile_dp :"no profile match",
                    followers : 10000,
                    following:200

                }
               )

            }
            else
            {
                reject("sorry its not correct")

            }},2000)

    })
}

function post (user1)
{
    console.log("fetching user post  details  for that user id ...", user1)
     return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if (user1)
            {
                console.log("post fetch succfully")
                resolve({
                    post1_like:22,
                    post2_like:25,
                    post3_like:22

                }
               )

            }
            else
            {
                reject("sorry its not correct")

            }},2000)

    })
}



login("shubhu1909", "s1234")
  .then((user) => {
    return profilefetch(user.userid);
  })
  .then((profile) => {
    return userfriendsdata(profile.followers);
  })
  .then((friends) => {
    //console.log(friends)
    return post(friends.user1);
  })
  .then(() => {
    console.log("hello promise done");
  })
  .catch((err) => {
    console.log(err);
  });
