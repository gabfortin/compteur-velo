from datetime import datetime, timedelta
import os

SITE_DATA_FILE = os.path.join('data', 'site.json')

_LABEL_FMT = '%Y-%m-%d %H:%M'


def encode_hour_runs(labels):
    runs, prev = [], None
    for label in labels:
        dt = datetime.strptime(label, _LABEL_FMT)
        if runs and dt - prev == timedelta(hours=1):
            runs[-1][1] += 1
        else:
            runs.append([label, 1])
        prev = dt
    return runs


def decode_hour_runs(runs):
    return [(datetime.strptime(start, _LABEL_FMT) + timedelta(hours=k)).strftime(_LABEL_FMT)
            for start, count in runs for k in range(count)]
