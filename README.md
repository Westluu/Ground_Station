# Ground_Station

## AWIPS Satellite Weather Data Integration

This project integrates with AWIPS (Advanced Weather Interactive Processing System) to pull open-source satellite weather data.

### What is AWIPS?

AWIPS is an open-source weather forecasting display and analysis package developed by NWS/Raytheon and released by Unidata. It provides access to real-time satellite data from GOES and other weather satellites.

### Setup

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the satellite data script**
   ```bash
   python awips_satellite_data.py
   ```

### Features

- Connects to Unidata's public EDEX server (edex-cloud.unidata.ucar.edu)
- Queries available satellite products and sectors
- Retrieves satellite imagery data (IR, Visible, Water Vapor, etc.)
- Supports multiple sectors: CONUS, FullDisk, East, West, and more

### Available Data

The script provides access to:
- **Physical Elements**: IR (Infrared), Visible, WV (Water Vapor), and more
- **Sectors**: CONUS, FullDisk, East, West, Alaska, Hawaii, Puerto Rico
- **Sources**: GOES-East, GOES-West satellite data
- **Real-time updates**: Data typically available within hours of satellite observation

### Resources

- [Python-AWIPS Documentation](https://unidata.github.io/python-awips/)
- [AWIPS GitHub Repository](https://github.com/Unidata/python-awips)
- [Unidata AWIPS](https://www.unidata.ucar.edu/software/awips2/)

### License

AWIPS source code and binaries are in the public domain with no restrictions on download, modification, or distribution.
