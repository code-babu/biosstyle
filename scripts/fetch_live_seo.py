import json
import datetime
import urllib.parse
from google.oauth2 import service_account
from google.auth.transport.requests import Request
import requests

def main():
    config_path = r'C:\Users\HP\.config\claude-seo\google-api.json'
    with open(config_path, 'r', encoding='utf-8') as f:
        cfg = json.load(f)

    sa_path = cfg['service_account_path']
    api_key = cfg.get('api_key')
    site_url = 'https://www.biosstyle.com/'

    scopes = [
        'https://www.googleapis.com/auth/webmasters.readonly',
        'https://www.googleapis.com/auth/webmasters'
    ]
    creds = service_account.Credentials.from_service_account_file(sa_path, scopes=scopes)
    creds.refresh(Request())
    headers = {
        'Authorization': f'Bearer {creds.token}',
        'Content-Type': 'application/json'
    }

    encoded_site = urllib.parse.quote(site_url, safe='')

    today = datetime.date.today()
    end_date = (today - datetime.timedelta(days=3)).strftime('%Y-%m-%d')
    start_date = (today - datetime.timedelta(days=31)).strftime('%Y-%m-%d')

    print(f"Date Range: {start_date} to {end_date}")

    # 1. Site Totals
    r_tot = requests.post(
        f'https://www.googleapis.com/webmasters/v3/sites/{encoded_site}/searchAnalytics/query',
        headers=headers,
        json={'startDate': start_date, 'endDate': end_date, 'type': 'web'}
    )
    totals_data = r_tot.json()

    # 2. Top Queries (Clicks & Impressions)
    r_q = requests.post(
        f'https://www.googleapis.com/webmasters/v3/sites/{encoded_site}/searchAnalytics/query',
        headers=headers,
        json={'startDate': start_date, 'endDate': end_date, 'dimensions': ['query'], 'rowLimit': 50}
    )
    queries_data = r_q.json().get('rows', [])

    # 3. Top Pages
    r_p = requests.post(
        f'https://www.googleapis.com/webmasters/v3/sites/{encoded_site}/searchAnalytics/query',
        headers=headers,
        json={'startDate': start_date, 'endDate': end_date, 'dimensions': ['page'], 'rowLimit': 50}
    )
    pages_data = r_p.json().get('rows', [])

    # 4. Sitemaps
    r_s = requests.get(
        f'https://www.googleapis.com/webmasters/v3/sites/{encoded_site}/sitemaps',
        headers=headers
    )
    sitemaps_data = r_s.json().get('sitemap', [])

    # 5. PageSpeed Insights (Mobile & Desktop) using api_key
    psi_results = {}
    if api_key:
        for strategy in ['mobile', 'desktop']:
            try:
                psi_url = f"https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url={urllib.parse.quote(site_url)}&strategy={strategy}&key={api_key}"
                r_psi = requests.get(psi_url, timeout=30)
                if r_psi.status_code == 200:
                    data = r_psi.json()
                    lighthouse = data.get('lighthouseResult', {})
                    categories = lighthouse.get('categories', {})
                    audits = lighthouse.get('audits', {})
                    loading_exp = data.get('loadingExperience', {})
                    
                    psi_results[strategy] = {
                        'performance_score': categories.get('performance', {}).get('score', 0) * 100,
                        'seo_score': categories.get('seo', {}).get('score', 0) * 100,
                        'accessibility_score': categories.get('accessibility', {}).get('score', 0) * 100,
                        'best_practices_score': categories.get('best-practices', {}).get('score', 0) * 100,
                        'fcp': audits.get('first-contentful-paint', {}).get('displayValue'),
                        'lcp': audits.get('largest-contentful-paint', {}).get('displayValue'),
                        'tbt': audits.get('total-blocking-time', {}).get('displayValue'),
                        'cls': audits.get('cumulative-layout-shift', {}).get('displayValue'),
                        'speed_index': audits.get('speed-index', {}).get('displayValue'),
                        'crux_overall': loading_exp.get('overall_category', 'NO_DATA')
                    }
                else:
                    psi_results[strategy] = {'error': f"Status {r_psi.status_code}: {r_psi.text[:200]}"}
            except Exception as e:
                psi_results[strategy] = {'error': str(e)}

    output = {
        'site': site_url,
        'date_range': {'start': start_date, 'end': end_date},
        'totals': totals_data,
        'sitemaps': sitemaps_data,
        'top_queries': queries_data,
        'top_pages': pages_data,
        'pagespeed': psi_results
    }

    with open('live_seo_data.json', 'w', encoding='utf-8') as out_f:
        json.dump(output, out_f, indent=2)

    print("SUCCESS: live_seo_data.json written")

if __name__ == '__main__':
    main()
