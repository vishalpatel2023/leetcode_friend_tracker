async function getContestSolveStats(username) {
  const endpoint = 'https://leetcode.com/graphql';
  
  const query = `
    query userContestRankingHistory($username: String!) {
      userContestRankingHistory(username: $username) {
        attended
        problemsSolved
        ranking
        rating
        contest {
          title
        }
      }
    }
  `;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36',
        'Referer': `https://leetcode.com/u/${username}/`
      },
      body: JSON.stringify({
        query: query,
        variables: { username: username }
      })
    });

    const result = await response.json();
    
    if (!result.data || !result.data.userContestRankingHistory) {
        throw new Error("User not found or has no contest history");
    }

    const history = result.data.userContestRankingHistory;

    return history;

  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

// testing....

// const result = await getContestSolveStats('vishalpatel_79');
// console.log(result); //working finee

class User{
    username = "abc";
    friends = [];
    friend_count = 0;
    constructor(username){
        this.username = username;
        this.friends.push(username); //you are friend of yourself initially
        
        this.friend_count++;
    }

    add_friend(user){
        this.friends.push(user);
        console.log("Now friend list become: ");
        console.log(this.friends);
        this.friend_count++;
    }

    async compare_performance(){
        //fetch your statistics and your friend statistics

        //for current user and for his friend fetch 
        //contest name--> how many solved in that contest

        const info = [];

        for(let i=0; i<this.friend_count; i++){
            const result = await getContestSolveStats(this.friends[i]);
            
            info.push(result);
        }
        return info;
    }

    async print_comparison(){
        const result = await this.compare_performance();

        //print result list now
        //collect unique contest first then for each contest extract info of those users who were present in this contest

        const unique_contest = new Set();

        let tracker = [];

        for(let i=0; i<this.friend_count; i++){
          const mp = new Map();

          let contest_arr = result[i];
          for(const x of contest_arr){
            // console.log(x.contest.title);
            unique_contest.add(x.contest.title);
            mp.set(x.contest.title,{
              solved: x.problemsSolved,
              rank: x.ranking,
              rating: x.rating
            });
          }
          tracker.push(mp);
          // console.log(contest_arr);
        }

        // console.log(unique_contest);

        //now corresponding each contest print info
        
        for(const x of unique_contest){
          console.log("----- Contest: ",x);

          for(let i=0; i<this.friend_count; i++){
            //is this friend attended this contest?
            console.log("User: ",this.friends[i]);
            // console.log(tracker[i]);

            if(tracker[i].has(x)){
              //yes attended
              //print no of solved problem
              const result = tracker[i].get(x);
              console.log("Problem solved: ",result.solved);
              console.log("Ranking: ",result.rank);
              console.log("Rating: ",result.rating);
            }else{
              console.log("Not attended\n");
            }
            console.log();
          }
          console.log("......................................................");
          console.log();
        }
    }

};

const user1 = new User('vishalpatel_79');

user1.add_friend('astronix1')

user1.print_comparison();