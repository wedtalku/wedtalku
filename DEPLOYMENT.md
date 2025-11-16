# Deployment Guide - WedTalku

## 🚀 Production Deployment

### Environment Setup

1. **Environment Variables**
   ```bash
   # Copy environment template
   cp .env.example .env
   
   # Fill in your Supabase credentials
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Deploy to Hosting Platforms**
   
   #### Vercel (Recommended)
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel --prod
   ```

   #### Netlify
   ```bash
   # Install Netlify CLI
   npm i -g netlify-cli
   
   # Deploy
   netlify deploy --prod --dir=dist
   ```

   #### GitHub Pages
   ```bash
   # Update vite.config.ts base path
   base: '/your-repo-name/'
   
   # Build and deploy
   npm run build
   # Deploy dist/ folder to gh-pages branch
   ```

### Supabase Setup

1. **Create Database**
   ```sql
   -- Run the database/schema.sql file in your Supabase SQL Editor
   -- This will create all necessary tables, functions, and RLS policies
   ```

2. **Configure Storage**
   - Create storage buckets: `gallery-images`, `music-tracks`
   - Set up appropriate access policies

3. **Environment Variables**
   - Get Supabase URL and anon key from project settings
   - Add to your deployment platform environment variables

### Performance Optimization

The project is already optimized with:
- Code splitting and lazy loading
- Image optimization with proper sizing
- Bundle optimization with manual chunks
- CSS minification and purging
- Gzip compression (handled by hosting)

### Security Features

- Row Level Security (RLS) enabled on all user data
- Type-safe API calls with TypeScript
- Input validation and sanitization
- CORS configured for Supabase
- Environment variable protection

### Monitoring & Analytics

- Google Analytics integration ready
- Supabase real-time monitoring
- Error tracking setup
- Performance metrics collection

## 🌍 Domain Configuration

### Custom Domain Setup

1. **DNS Configuration**
   ```
   A Record: @ -> Your hosting IP
   CNAME Record: www -> Your hosting domain
   ```

2. **SSL Certificate**
   - Automatically provided by most hosting platforms
   - Ensure HTTPS redirects are configured

### SEO Optimization

- Meta tags configured for all pages
- Open Graph tags for social sharing
- Structured data markup
- Sitemap generation ready
- Robots.txt configured

## 📱 Mobile Optimization

- Responsive design for all screen sizes
- Touch-friendly interactions
- Optimized images for mobile
- Progressive Web App ready

## 🔧 Maintenance

### Regular Updates

1. **Dependencies**
   ```bash
   npm update
   npm audit fix
   ```

2. **Build Updates**
   ```bash
   npm run build
   # Deploy updated build
   ```

3. **Database Backups**
   - Configure automatic backups in Supabase
   - Regular data export for additional safety

### Monitoring

- Check build logs regularly
- Monitor Supabase usage and quotas
- Track performance metrics
- Review error logs

## 🆘 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check TypeScript errors
   - Verify environment variables
   - Ensure all dependencies are installed

2. **API Connection Issues**
   - Verify Supabase URL and keys
   - Check CORS settings
   - Review RLS policies

3. **Performance Issues**
   - Check bundle size
   - Optimize images
   - Review database queries

### Support Contact

- Email: support@wedtalku.com
- Documentation: docs.wedtalku.com
- GitHub Issues: github.com/wedtalku/wedtalku/issues

---

## 📋 Deployment Checklist

- [ ] Environment variables configured
- [ ] Database schema deployed
- [ ] Storage buckets created
- [ ] Build process tested
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] SEO metadata verified
- [ ] Analytics tracking setup
- [ ] Error monitoring configured
- [ ] Backup strategy implemented
- [ ] Performance optimization verified
- [ ] Security audit completed