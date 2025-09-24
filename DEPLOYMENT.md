# Vercel Deployment Guide

## Prerequisites
1. GitHub account
2. Vercel account (free)
3. Your code pushed to a GitHub repository

## Step 1: Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Step 2: Deploy Backend

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project" → Import from GitHub
3. Select your repository
4. Configure settings:
   - **Root Directory**: `backend`
   - **Framework Preset**: `Other`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add Environment Variables:
   ```
   DATABASE_URL=your_neon_database_url_here
   JWT_SECRET=your_jwt_secret_here
   ```

6. Deploy!

## Step 3: Deploy Frontend

1. Create another Vercel project from the same repo
2. Configure settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

3. Add Environment Variable:
   ```
   VITE_API_URL=https://your-backend-url.vercel.app/api
   ```
   Replace `your-backend-url` with the actual URL from step 2.

4. Deploy!

## Step 4: Test Your Deployment

Visit your frontend URL and test:
- Login with: `admin@acme.test` / `password`
- Create notes
- Test subscription upgrade

## Environment Variables Summary

### Backend (.env)
```
DATABASE_URL="your_neon_postgres_url"
JWT_SECRET="your_strong_jwt_secret"
```

### Frontend (Vercel Environment Variables)
```
VITE_API_URL="https://your-backend-url.vercel.app/api"
```

## Troubleshooting

### Common Issues:
1. **CORS Errors**: Backend already has CORS enabled
2. **Database Connection**: Ensure DATABASE_URL is correct
3. **API Not Found**: Check VITE_API_URL format
4. **Build Failures**: Check Node.js version compatibility

### Logs:
- Backend logs: Vercel Dashboard → Your Backend Project → Functions tab
- Frontend logs: Vercel Dashboard → Your Frontend Project → Functions tab

## Post-Deployment Updates

To update your app:
1. Push changes to GitHub
2. Vercel will automatically redeploy
3. No manual intervention needed!