# MongoDB Connection Setup

If you get **"Connection failed"** when starting the backend, MongoDB is not reachable. Use **MongoDB Atlas** (free cloud) — no local install needed.

---

## Step-by-Step: MongoDB Atlas (5 minutes)

### 1. Create a Free Account
- Go to: **https://www.mongodb.com/cloud/atlas/register**
- Sign up (free, use Google or email)

### 2. Create a Free Cluster
- After login, click **"Build a Database"**
- Choose **M0 FREE** tier → **Create**
- Select a region close to you
- Cluster name: keep default or use `Cluster0`
- Click **Create**

### 3. Create a Database User
- Choose **Username and Password** (not certificate)
- Username: `internship` (or any name)
- Password: create a strong password and **SAVE IT**
- Click **Create User**

### 4. Allow Network Access
- For **Where would you like to connect from?**
- Click **Add My Current IP Address**
- Or click **Allow Access from Anywhere** (`0.0.0.0/0`) for development only
- Click **Finish and Close**

### 5. Get Your Connection String
- Click **Connect** on your cluster
- Choose **Drivers** (or "Connect using an application")
- Copy the connection string, e.g.:
  ```
  mongodb+srv://internship:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
  ```
- Replace `<password>` with your actual database user password
- Add database name before `?`:
  ```
  mongodb+srv://internship:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/internship_assignment?retryWrites=true&w=majority
  ```

### 6. Update Backend .env
1. Open `backend/.env`
2. Set:
   ```
   MONGODB_URI=mongodb+srv://internship:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/internship_assignment?retryWrites=true&w=majority
   ```
3. Replace `YOUR_PASSWORD` and `cluster0.xxxxx` with your real values
4. Save the file

### 7. Restart Backend
```powershell
cd backend
npm run dev
```
You should see: **Connected to MongoDB** and **Server running on port 5000**

---

## Local MongoDB (alternative)
If you have MongoDB installed locally and it is running:
```
MONGODB_URI=mongodb://localhost:27017/internship_assignment
```
