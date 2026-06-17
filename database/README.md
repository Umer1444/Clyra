# Clyra Website Database Documentation

## Overview
This directory contains all database schemas, migrations, and documentation for the Clyra website.

## Database Tables

### 1. **profiles**
Stores extended user profile information beyond Supabase auth.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key, references auth.users |
| full_name | TEXT | User's full name |
| company_name | TEXT | Company name (optional) |
| phone | TEXT | Phone number |
| created_at | TIMESTAMP | Account creation time |
| updated_at | TIMESTAMP | Last update time |

**RLS Policies:**
- Users can view/update their own profile
- Automatically created on user signup

---

### 2. **projects**
Stores client projects and their status.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| client_id | UUID | References auth.users |
| title | TEXT | Project title |
| description | TEXT | Project description |
| status | TEXT | active, completed, review, paused |
| created_at | TIMESTAMP | Creation time |
| updated_at | TIMESTAMP | Last update time |

**RLS Policies:**
- Users can view their own projects
- Admins can manage all projects

---

### 3. **deliverables**
Stores project deliverables and downloadable files.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| client_id | UUID | References auth.users |
| project_id | UUID | References projects (optional) |
| title | TEXT | Deliverable title |
| description | TEXT | Description |
| file_url | TEXT | Download link |
| status | TEXT | pending, ready, delivered, approved |
| due_date | TIMESTAMP | Due date (optional) |
| created_at | TIMESTAMP | Creation time |
| updated_at | TIMESTAMP | Last update time |

**RLS Policies:**
- Users can view their own deliverables
- Admins can manage all deliverables

---

### 4. **contact_submissions**
Stores all contact form submissions from the website.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | TEXT | Submitter name |
| email | TEXT | Contact email |
| phone | TEXT | Phone number (optional) |
| service | TEXT | Selected service |
| subject | TEXT | Message subject |
| message | TEXT | Message content |
| source_page | TEXT | Page where form was submitted |
| status | TEXT | new, in_progress, resolved, closed |
| created_at | TIMESTAMP | Submission time |
| updated_at | TIMESTAMP | Last update time |

**RLS Policies:**
- Anyone can submit (INSERT)
- Only admins can view/manage

---

### 5. **call_requests**
Stores call request submissions from the entry popup.

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | TEXT | Requester name |
| phone | TEXT | Phone number |
| email | TEXT | Email (optional) |
| best_time | TEXT | Preferred call time |
| status | TEXT | pending, called, scheduled, completed, cancelled |
| notes | TEXT | Admin notes |
| created_at | TIMESTAMP | Request time |
| updated_at | TIMESTAMP | Last update time |

**RLS Policies:**
- Anyone can submit (INSERT)
- Only admins can view/manage

---

## Running Migrations

### Option 1: Supabase Dashboard (Recommended)
1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the contents of `migrations/001_initial_schema.sql`
4. Paste and run the script

### Option 2: Supabase CLI
```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link to your project
supabase link --project-ref YOUR_PROJECT_REF

# Run migration
supabase db push
```

### Option 3: Direct SQL Execution
```bash
psql postgresql://[USER]:[PASSWORD]@[HOST]:[PORT]/[DATABASE] < migrations/001_initial_schema.sql
```

---

## Security Features

### Row Level Security (RLS)
All tables have RLS enabled with appropriate policies:
- **Public forms**: Anyone can INSERT (contact, call requests)
- **User data**: Users can only access their own data
- **Admin data**: Admins can access all data via JWT role check

### Automatic Triggers
- `updated_at` automatically updates on row changes
- `profiles` table automatically created on user signup
- User metadata from signup form saved to profile

### Indexes
Optimized indexes on:
- Foreign keys (client_id, project_id)
- Status fields for filtering
- Timestamps for sorting
- Email/phone for lookups

---

## Admin Access

To grant admin access to a user:

```sql
-- Update user metadata in Supabase Auth
UPDATE auth.users
SET raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
WHERE email = 'admin@example.com';
```

---

## Backup Recommendations

1. **Enable Point-in-Time Recovery** in Supabase dashboard
2. **Daily automatic backups** (included in Supabase Pro)
3. **Export critical data** weekly:
   ```bash
   supabase db dump -f backup.sql
   ```

---

## Data Retention Policy

- **Contact Submissions**: Keep indefinitely for analytics
- **Call Requests**: Archive after 90 days
- **User Data**: Delete on account deletion (CASCADE)
- **Projects/Deliverables**: Soft delete recommended

---

## Performance Optimization

### Current Indexes
All foreign keys and commonly filtered fields are indexed.

### Future Optimizations
- Consider partitioning `contact_submissions` by date if > 1M rows
- Add full-text search indexes if implementing search
- Monitor slow queries in Supabase dashboard

---

## Troubleshooting

### Common Issues

**Issue**: "relation already exists"
- **Solution**: Tables already created, safe to ignore or drop first

**Issue**: RLS blocking queries
- **Solution**: Check JWT token includes correct user ID
- **Admin**: Ensure `role: admin` in JWT claims

**Issue**: Trigger not firing
- **Solution**: Verify function exists and trigger is active:
  ```sql
  SELECT * FROM pg_trigger WHERE tgname LIKE '%updated_at%';
  ```

---

## Support

For database-related issues:
1. Check Supabase logs in dashboard
2. Review RLS policies if access denied
3. Verify indexes exist for slow queries
4. Contact support@clyra.com for assistance
