# Vercel Deployment Fix Guide

## 🚨 Issue Found
Your backend deployment failed because Vercel serverless functions need specific configuration.

## ✅ Fixes Applied

### 1. Backend Configuration Fixed
- ✅ Created `backend/api/index.ts` for Vercel serverless functions
- ✅ Updated `backend/vercel.json` with proper serverless config
- ✅ Added `@vercel/node` dependency
- ✅ Modified main server to work in both local and production

### 2. Frontend Debugging Added
- ✅ Added console logging to see API URL in browser console

## 🚀 Next Steps

### Step 1: Push the fixes to GitHub
```bash
git push origin main
```

### Step 2: Redeploy Backend on Vercel
1. Go to your backend Vercel project: https://multi-tenant-notes-app-pearl.vercel.app/
2. Go to Settings → Git
3. Click "Redeploy" or it should auto-deploy from the Git push

### Step 3: Update Frontend Environment Variable
1. Go to your frontend Vercel project: https://multi-tenant-notes-app-kb2m.vercel.app/
2. Go to Settings → Environment Variables
3. Add: `VITE_API_URL` = `https://multi-tenant-notes-app-pearl.vercel.app`
   (NOTE: No `/api` at the end - the backend routes already include this)

### Step 4: Redeploy Frontend
1. After adding the environment variable
2. Go to Deployments tab
3. Click "Redeploy" on the latest deployment

## 🧪 Testing After Deployment

### Test Backend:
```bash
curl https://multi-tenant-notes-app-pearl.vercel.app/health
```
Should return: `{"status":"ok"}`

### Test Login API:
```bash
curl -X POST https://multi-tenant-notes-app-pearl.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@acme.test","password":"password"}'
```

### Test Frontend:
1. Open: https://multi-tenant-notes-app-kb2m.vercel.app/login
2. Open browser console (F12)
3. Check the API_URL log - should show your backend URL
4. Try logging in with: `admin@acme.test` / `password`

## 🔧 Environment Variables Summary

### Backend Vercel Environment Variables:
- `DATABASE_URL` - Your Neon PostgreSQL URL
- `JWT_SECRET` - Your JWT secret

### Frontend Vercel Environment Variables:
- `VITE_API_URL` = `https://multi-tenant-notes-app-pearl.vercel.app`

## 🐛 Troubleshooting

If still not working:
1. Check Vercel Function logs in your backend project
2. Check browser console for frontend errors
3. Verify environment variables are set correctly
4. Make sure both deployments completed successfully