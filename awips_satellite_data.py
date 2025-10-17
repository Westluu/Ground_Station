#!/usr/bin/env python3
"""
AWIPS Satellite Data Retrieval Script

This script connects to Unidata's public EDEX server and retrieves satellite data.
EDEX (Environmental Data Exchange) is the server-side component of AWIPS that handles
data requests, decoding, ingestion, and storage.
"""

from awips.dataaccess import DataAccessLayer


def connect_to_awips(server="edex-cloud.unidata.ucar.edu"):
    """
    Connect to AWIPS EDEX server.

    Args:
        server (str): EDEX server address. Default is Unidata's public cloud server.
    """
    print(f"Connecting to EDEX server: {server}")
    DataAccessLayer.changeEDEXHost(server)
    print("Connected successfully!")


def get_available_satellite_products():
    """
    Query available satellite data products from EDEX server.

    Returns:
        list: Available satellite identifiers and metadata
    """
    request = DataAccessLayer.newDataRequest()
    request.setDatatype("satellite")

    print("\n=== Available Satellite Data ===")

    # Get available satellites/sources
    sources = DataAccessLayer.getAvailableLocationNames(request)
    print(f"\nAvailable Sources: {sources}")

    # Get available parameters
    params = DataAccessLayer.getAvailableParameters(request)
    print(f"\nAvailable Parameters: {params}")

    # Get available identifiers
    identifiers = DataAccessLayer.getIdentifierValues(request, "physicalElement")
    print(f"\nAvailable Physical Elements: {identifiers}")

    sectors = DataAccessLayer.getIdentifierValues(request, "sectorID")
    print(f"\nAvailable Sectors: {sectors}")

    return {
        "sources": sources,
        "parameters": params,
        "physical_elements": identifiers,
        "sectors": sectors
    }


def get_satellite_data(physical_element="IR", sector="CONUS", max_results=1):
    """
    Retrieve satellite data for a specific product and sector.

    Args:
        physical_element (str): Physical element to retrieve (e.g., "IR", "Visible", "WV")
        sector (str): Sector ID (e.g., "CONUS", "FullDisk", "East", "West")
        max_results (int): Maximum number of results to return

    Returns:
        list: Data response objects
    """
    request = DataAccessLayer.newDataRequest()
    request.setDatatype("satellite")

    # Set identifiers
    request.addIdentifier("physicalElement", physical_element)
    request.addIdentifier("sectorID", sector)

    print(f"\n=== Retrieving {physical_element} data for {sector} sector ===")

    # Get available times
    times = DataAccessLayer.getAvailableTimes(request)
    print(f"Available times: {len(times)} timestamps")

    if times:
        # Get most recent data
        request.setTimes(times[-max_results:])
        response = DataAccessLayer.getGridData(request)

        print(f"Retrieved {len(response)} data objects")

        for i, data in enumerate(response):
            print(f"\nData object {i+1}:")
            print(f"  Time: {data.getDataTime()}")
            print(f"  Grid geometry: {data.getGridGeometry()}")
            print(f"  Parameter: {data.getParameter()}")
            print(f"  Level: {data.getLevel()}")
            print(f"  Unit: {data.getUnit()}")

            # Get the actual data array
            grid_data = data.getRawData()
            print(f"  Data shape: {grid_data.shape}")
            print(f"  Data range: [{grid_data.min():.2f}, {grid_data.max():.2f}]")

        return response
    else:
        print("No data available for the requested parameters")
        return []


def main():
    """Main execution function."""
    try:
        # Connect to AWIPS EDEX server
        connect_to_awips()

        # Get available products
        available = get_available_satellite_products()

        # Example: Retrieve infrared satellite data for CONUS
        print("\n" + "="*50)
        print("Example: Retrieving IR satellite data")
        print("="*50)

        data = get_satellite_data(
            physical_element="IR",
            sector="CONUS",
            max_results=1
        )

        if data:
            print(f"\n✓ Successfully retrieved {len(data)} satellite data object(s)")

    except Exception as e:
        print(f"\n✗ Error: {e}")
        print("\nTroubleshooting:")
        print("1. Ensure python-awips is installed: pip install python-awips")
        print("2. Check network connectivity to edex-cloud.unidata.ucar.edu")
        print("3. Verify the requested physical element and sector are available")


if __name__ == "__main__":
    main()
