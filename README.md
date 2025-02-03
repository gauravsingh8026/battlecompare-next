

### **Lifeline in BattleCompare MVP Features (Phase 1)**  

#### **1. Core Gameplay**  
- **Starting Points:** Start the game with **0 points**.  
- **Correct Answer:**  
  - **+10 points** for each correct answer.  
  - **Score increases by 1** for every correct answer, but **does not increase due to lifelines**.  
- **Incorrect Answer:**  
  - **-30 points** for each incorrect answer.  
  - **Score remains unchanged** (i.e., no increment on incorrect answers).  
  - If points drop below **30**, the game ends.  
  - **Game ends when points reach 0 or go negative.**  
- **Score Reset:** The score **resets to 0** when the game ends.  

#### **2. High Score System**  
- Personal high scores are stored in Firestore in a structured format to support future game types.  
- High scores are saved in:  
  1. **Personal high score document** (user-based).  
  2. **Leaderboard collection** (global).  
- **Bonus Points:**  
  - When a player **surpasses their personal best**, they are awarded **+30 points**.  
  - Bonus notification displayed via an animation.  

#### **3. Points & Lifeline Management**  
- Points act as a **passive lifeline system** (no explicit UI for lifelines).  
- Points are displayed alongside the score but **not shown on the leaderboard.**  
- Simple slide-up animations for point changes:  
  - **"+10" for correct answers.**  
  - **"-30" for incorrect answers.**  

#### **4. Leaderboard System**  
- Displays top scores based on the highest achieved score.  
- The leaderboard only considers the **score**, not the points system.  

#### **5. UI/UX Considerations**  
- Minimal and clean UI showing:  
  - Current score.  
  - Available points.  
- Subtle animations to make the experience engaging.  
- Informational message when starting:  
  _"Earn points by answering correctly and use them to keep playing!"_  

---


<!--
    giphy key
 izLbd0PCpcu90It9Hg2HeGdRx6F9zk7R 

 "fail"
"oops"
"sad"
"try again"
"game over"
"facepalm"
"loser"
"crying"
"better luck next time"
"disappointed"
"epic fail"
 just to make a git push
 
 -->
 [logos of indian companies](https://commons.wikimedia.org/wiki/Category:SVG_logos_of_companies_of_India)
