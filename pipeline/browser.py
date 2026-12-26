import os,shutil
def launch_args():
    for c in [os.environ.get('CHROME'),'/usr/bin/google-chrome','/usr/bin/chromium',shutil.which('google-chrome') or '',shutil.which('chromium') or '']:
        if c and os.path.exists(c): return dict(executable_path=c,args=['--no-sandbox'])
    return dict(args=['--no-sandbox'])  # playwright's bundled chromium
