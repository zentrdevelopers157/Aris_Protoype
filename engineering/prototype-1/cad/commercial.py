"""Editable targets, INR excluding tax. Run with Python, no dependencies."""
import csv
from pathlib import Path
p=Path(__file__).parent
# Three hypothetical contracts for the same 10,000 shipped units
rows=[
('Display engine and driver',2200,4200,8500),
('Custom guide HOE and relay',1600,3500,8000),
('Compute storage Wi-Fi and always-on',1500,2300,3500),
('Gaze RGB ToF IMU light and audio',1500,2400,3600),
('Two protected cells charging receiver and power',950,1600,2800),
('HDI flex passives connectors',750,1300,2300),
('Body pads thermal parts seals',550,950,1650),
('PCB assembly',300,550,1000),
('Final mechanical assembly',250,500,950),
('Optical alignment calibration and test',600,1300,3000)]
with (p/'commercial.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['INR per device','lean','planning','stress']);w.writerows(rows)
 def row(label,values):
    w.writerow([label,*[round(v,2) for v in values]]);print(label,[round(v) for v in values]);return values
 def total(items):return [sum(k) for k in zip(*(r[1:] for r in items))]
 parts=row('Parts',total(rows[:7]));assembly=row('Assembly incl alignment',total(rows[7:]))
 yields=row('Final yield',[.95,.90,.80])
 boxed=row('Packaging freight and warranty per shipped unit',[750,1450,2500])
 cost=row('Shipped cost',[(b+a)/y+e for b,a,y,e in zip(parts,assembly,yields,boxed)])
 nre=row('Development tooling and validation allocation',[3000]*3)
 price=row('Pre-tax direct price at 35% contribution after allocation',[(v+n)/.65 for v,n in zip(cost,nre)])
 assert parts[1]==16250 and assembly[1]==2350
