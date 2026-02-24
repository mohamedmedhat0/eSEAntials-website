# Deployment Guide - eSEAntials Website

This guide provides detailed instructions for deploying the eSEAntials website to Google Cloud Storage.

## Prerequisites

Before you begin, ensure you have:

1. **Google Cloud Account**: Sign up at [cloud.google.com](https://cloud.google.com)
2. **Google Cloud SDK**: Install from [cloud.google.com/sdk](https://cloud.google.com/sdk)
3. **Domain**: eSEAntials.com (purchased from Google Domains or another registrar)
4. **Billing Enabled**: Enable billing on your Google Cloud project

## Step-by-Step Deployment

### 1. Set Up Google Cloud Project

```bash
# Login to Google Cloud
gcloud auth login

# Create a new project (or use existing)
gcloud projects create eseantials-website --name="eSEAntials Website"

# Set the project as active
gcloud config set project eseantials-website

# Enable required APIs
gcloud services enable storage-api.googleapis.com
gcloud services enable compute.googleapis.com
```

### 2. Create Storage Bucket

The bucket name should match your domain for proper DNS configuration.

```bash
# Create bucket with website configuration
gsutil mb -c STANDARD -l US gs://www.eseantials.com

# Alternative: Create bucket for root domain
gsutil mb -c STANDARD -l US gs://eseantials.com
```

### 3. Configure Bucket for Static Website Hosting

```bash
# Set main page and error page
gsutil web set -m index.html -e 404.html gs://www.eseantials.com

# Make bucket contents publicly readable
gsutil iam ch allUsers:objectViewer gs://www.eseantials.com

# Enable CORS (if needed for API calls)
cat > cors.json << EOF
[
  {
    "origin": ["*"],
    "method": ["GET", "HEAD"],
    "responseHeader": ["Content-Type"],
    "maxAgeSeconds": 3600
  }
]
EOF

gsutil cors set cors.json gs://www.eseantials.com
```

### 4. Upload Website Files

```bash
# Navigate to your website directory
cd /path/to/eseantials-website

# Upload all files
gsutil -m rsync -r -d . gs://www.eseantials.com

# Or upload specific directories
gsutil -m cp -r *.html gs://www.eseantials.com/
gsutil -m cp -r css gs://www.eseantials.com/css
gsutil -m cp -r js gs://www.eseantials.com/js
gsutil -m cp -r images gs://www.eseantials.com/images

# Set cache control for static assets
gsutil -m setmeta -h "Cache-Control:public, max-age=3600" gs://www.eseantials.com/css/*
gsutil -m setmeta -h "Cache-Control:public, max-age=3600" gs://www.eseantials.com/js/*
gsutil -m setmeta -h "Cache-Control:public, max-age=86400" gs://www.eseantials.com/images/*
```

### 5. Verify Upload

```bash
# List all files in bucket
gsutil ls -r gs://www.eseantials.com

# Test public access
curl -I https://storage.googleapis.com/www.eseantials.com/index.html
```

### 6. Configure Domain DNS

#### Option A: Using Google Domains

1. Go to [domains.google.com](https://domains.google.com)
2. Select your domain (eseantials.com)
3. Click "DNS" in the left menu
4. Add the following records:

**For www subdomain:**
```
Type: CNAME
Name: www
Data: c.storage.googleapis.com.
TTL: 1 hour
```

**For root domain (redirect to www):**
```
Type: A
Name: @
Data: 216.239.32.21
      216.239.34.21
      216.239.36.21
      216.239.38.21
TTL: 1 hour
```

#### Option B: Using Other DNS Providers

Add similar CNAME and A records in your DNS provider's control panel.

### 7. Verify Domain Ownership

```bash
# Verify domain ownership with Google
gcloud domains verify eseantials.com

# Follow the verification instructions provided
```

### 8. Set Up HTTPS with Load Balancer (Recommended)

For HTTPS support, use Google Cloud Load Balancer:

#### Create Backend Bucket

```bash
# Create backend bucket
gcloud compute backend-buckets create eseantials-backend \
    --gcs-bucket-name=www.eseantials.com \
    --enable-cdn
```

#### Create URL Map

```bash
# Create URL map
gcloud compute url-maps create eseantials-url-map \
    --default-backend-bucket=eseantials-backend
```

#### Create SSL Certificate

```bash
# Create managed SSL certificate
gcloud compute ssl-certificates create eseantials-ssl-cert \
    --domains=eseantials.com,www.eseantials.com \
    --global
```

#### Create HTTPS Proxy

```bash
# Create target HTTPS proxy
gcloud compute target-https-proxies create eseantials-https-proxy \
    --url-map=eseantials-url-map \
    --ssl-certificates=eseantials-ssl-cert
```

#### Create Forwarding Rule

```bash
# Reserve static IP
gcloud compute addresses create eseantials-ip --global

# Get the IP address
gcloud compute addresses describe eseantials-ip --global

# Create forwarding rule
gcloud compute forwarding-rules create eseantials-https-rule \
    --address=eseantials-ip \
    --global \
    --target-https-proxy=eseantials-https-proxy \
    --ports=443
```

#### Update DNS with Load Balancer IP

Update your DNS A records to point to the reserved static IP address.

### 9. Test Your Website

```bash
# Test HTTP access
curl -I http://www.eseantials.com

# Test HTTPS access (after SSL setup)
curl -I https://www.eseantials.com

# Check SSL certificate
openssl s_client -connect www.eseantials.com:443 -servername www.eseantials.com
```

Visit your website:
- http://www.eseantials.com
- https://www.eseantials.com (after SSL setup)

## Updating the Website

To update your website after making changes:

```bash
# Sync changes (deletes files not in source)
gsutil -m rsync -r -d . gs://www.eseantials.com

# Or upload specific files
gsutil cp index.html gs://www.eseantials.com/
gsutil cp -r js gs://www.eseantials.com/

# Clear CDN cache (if using load balancer)
gcloud compute url-maps invalidate-cdn-cache eseantials-url-map \
    --path "/*"
```

## Monitoring and Maintenance

### View Access Logs

```bash
# Enable logging
gsutil logging set on -b gs://eseantials-logs gs://www.eseantials.com

# View logs
gsutil ls gs://eseantials-logs
```

### Monitor Costs

```bash
# Check storage usage
gsutil du -sh gs://www.eseantials.com

# View billing in Cloud Console
gcloud alpha billing accounts list
```

### Set Up Monitoring

1. Go to Cloud Console > Monitoring
2. Create uptime checks for your website
3. Set up alerts for downtime or errors

## Troubleshooting

### Issue: 404 Not Found

**Solution:**
```bash
# Verify files are uploaded
gsutil ls gs://www.eseantials.com

# Check bucket permissions
gsutil iam get gs://www.eseantials.com
```

### Issue: DNS Not Resolving

**Solution:**
- Wait 24-48 hours for DNS propagation
- Verify DNS records with: `dig www.eseantials.com`
- Check DNS configuration in your registrar

### Issue: SSL Certificate Not Active

**Solution:**
```bash
# Check certificate status
gcloud compute ssl-certificates describe eseantials-ssl-cert --global

# Certificate provisioning can take 15-60 minutes
# Status should show: ACTIVE
```

### Issue: CORS Errors

**Solution:**
```bash
# Update CORS configuration
gsutil cors set cors.json gs://www.eseantials.com
```

## Cost Estimation

Approximate monthly costs for a small e-commerce site:

- **Storage**: $0.02/GB (~$0.10 for 5GB)
- **Network Egress**: $0.12/GB (first 1GB free)
- **Load Balancer**: ~$18/month (if using HTTPS)
- **SSL Certificate**: Free (Google-managed)

**Estimated Total**: $20-30/month for moderate traffic

## Security Best Practices

1. **Enable HTTPS**: Always use HTTPS in production
2. **Regular Backups**: Keep local copies of your website
3. **Access Control**: Limit who can upload to the bucket
4. **Monitor Access**: Review access logs regularly
5. **Update Dependencies**: Keep any third-party libraries updated

## Alternative Deployment Options

If Google Cloud Storage doesn't meet your needs, consider:

1. **Vercel**: Free tier, automatic HTTPS, great for static sites
2. **Netlify**: Similar to Vercel, easy deployment from Git
3. **GitHub Pages**: Free, but limited to public repositories
4. **AWS S3 + CloudFront**: Similar to GCS, more complex setup
5. **Firebase Hosting**: Google's alternative, easier setup

## Support

For deployment issues:
- Google Cloud Support: [cloud.google.com/support](https://cloud.google.com/support)
- Community: [stackoverflow.com](https://stackoverflow.com/questions/tagged/google-cloud-storage)
- Documentation: [cloud.google.com/storage/docs](https://cloud.google.com/storage/docs)

## Next Steps

After successful deployment:

1. ✅ Test all pages and functionality
2. ✅ Set up Google Analytics
3. ✅ Configure Stripe for payments
4. ✅ Set up EmailJS for notifications
5. ✅ Add real product images
6. ✅ Test on multiple devices
7. ✅ Set up monitoring and alerts
8. ✅ Create backup strategy
