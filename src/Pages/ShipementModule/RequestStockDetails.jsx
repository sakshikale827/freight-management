import { useParams } from "react-router-dom";
import {
  Card,
  Text,
  Title,
  Badge,
  Button,
  SimpleGrid,
  Group,
  Stack,
  Container,
  Flex,
} from "@mantine/core";
import {
  IconInfoCircle,
  IconCalendar,
  IconTruck,
  IconPackage,
  IconUser,
  IconCar,
} from "@tabler/icons-react";
import PageHeader from "../../Components/PageHeader/PageHeader";
import { useState, useEffect } from "react";
import axios from "axios";

const RequestStockDetails = () => {
  const { requestId } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const shipperId = localStorage.getItem('userId');

  // Fetch request data from the API
  useEffect(() => {
    const fetchRequestData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `http://localhost:9090/warehouse-request/shipper/${shipperId}`
        );
        const foundRequest = response.data.find(
          (req) => req.id.toString() === requestId
        );
        if (foundRequest) {
          setRequest(foundRequest);
        } else {
          setError("Request not found");
        }
      } catch (err) {
        setError("Error fetching request data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequestData();
  }, [requestId]);

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>{error}</Text>;
  if (!request) return <Text>Request Not Found</Text>;
  const productName =
    request.materialDetails[0]?.chemicalMaterialDetails?.chemicalName ||
    request.materialDetails[0]?.electronicsMaterialDetails?.electronicItemName ||
    request.materialDetails[0]?.fragileMaterialDetails?.fragileItemName ||
    request.materialDetails[0]?.perishableMaterialDetails?.perishableItemName ||
    request.materialDetails[0]?.liquidMaterial?.liquidItemName ||
    request.materialDetails[0]?.solidMaterial?.solidItemName ||
    "N/A";

  return (
    <Container fluid w={"100%"}>
      <PageHeader title="Warehouse Stocks" withActions={true} mt="lg" />
      <Card mt="xl" padding="xl" withBorder>
        <Stack spacing="lg">
          {/* Header */}
          <Flex align={"center"} justify={"space-between"} position="apart">
            <Title
              order={3}
              style={{
                color: "#1d4ed8",
                display: "flex",
                alignItems: "center",
              }}
            >
              <IconInfoCircle size={20} style={{ marginRight: 8 }} />
              Request Details
            </Title>
            <Badge size="lg" variant="light">
              ID: {request.id}
            </Badge>
          </Flex>

          <Text size="sm">
            <IconCalendar size={18} style={{ marginRight: 8 }} />
            {request.date}
          </Text>

          {/* Carrier Details */}
          <Card withBorder p="md" mt="md">
            <Title order={4} style={{ marginBottom: 12 }}>
              <IconTruck size={20} style={{ marginRight: 8 }} />
              Carrier Information
            </Title>
            <SimpleGrid cols={2} spacing="sm">
              <Text>
                <strong>Name</strong>
                <br /> {request.carrierName || "N/A"}
              </Text>
              <Text>
                <strong>Contact</strong>
                <br /> {request.carrierContact || "N/A"}
              </Text>
              <Text>
                <strong>Email</strong>
                <br /> {request.carrierEmail || "N/A"}
              </Text>
              <Text>
                <strong>Address</strong>
                <br /> {request.carrierAddress || "N/A"}
              </Text>
            </SimpleGrid>
          </Card>

          {/* Material Details */}
          {/* <Card withBorder p="md" mt="md">
            <Title order={4} style={{ marginBottom: 12 }}>
              <IconPackage size={20} style={{ marginRight: 8 }} />
              Material Information
            </Title>

            {request.materialDetails.map((material, index) => (
              <div key={material.id}>
                <hr style={{ border: "1px solid #d1d5db", margin: "16px 0" }} />
                <Title order={5} style={{ color: "#4b5563" }}>
                  Product {index + 1}
                </Title>
                <SimpleGrid cols={2} spacing="sm">
                  <Text>
                    <strong>Name</strong>
                    <br />{" "}
                    {material.fragileMaterialDetails?.fragileItemName || "N/A"}
                  </Text>
                  <Text>
                    <strong>Type</strong>
                    <br /> {material.materialType || "N/A"}
                  </Text>
                  <Text>
                    <strong>Category</strong>
                    <br />{" "}
                    {material.fragileMaterialDetails?.fragileCategory || "N/A"}
                  </Text>
                  <Text>
                    <strong>Weight</strong>
                    <br />{" "}
                    {material.materialWeight
                      ? `${material.materialWeight} ${
                          material.unitOfMeasurement || ""
                        }`
                      : "N/A"}
                  </Text>
                  <Text>
                    <strong>Packaging</strong>
                    <br /> {material.materialPackagingType || "N/A"}
                  </Text>
                  <Text>
                    <strong>Condition</strong>
                    <br /> {material.materialCondition || "N/A"}
                  </Text>
                  <Text>
                    <strong>Temp</strong>
                    <br /> {material.temperatureRequirements || "N/A"}
                  </Text>
                  <Text>
                    <strong>Hazardous</strong>
                    <br />
                    <Badge
                      color={material.hazardousMaterial ? "red" : "green"}
                      ml={4}
                    >
                      {material.hazardousMaterial ? "Yes" : "No"}
                    </Badge>
                  </Text>
                  {material.fragileMaterialDetails?.materialSensitivity && (
                    <Text>
                      <strong>Sensitivity</strong>
                      <br />{" "}
                      {material.fragileMaterialDetails.materialSensitivity}
                    </Text>
                  )}
                  {material.fragileMaterialDetails?.breakageRiskLevel && (
                    <Text>
                      <strong>Breakage Risk</strong>
                      <br />{" "}
                      {material.fragileMaterialDetails.breakageRiskLevel}
                    </Text>
                  )}
                  {material.safetyCertification && (
                    <Text>
                      <strong>Safety Certification</strong>
                      <br /> {material.safetyCertification}
                    </Text>
                  )}
                </SimpleGrid>
              </div>
            ))}
          </Card> */}

          {/* Material Details */}
          <Card withBorder p="md" mt="md">
            <Title order={4} style={{ marginBottom: 12 }}>
              <IconPackage size={20} style={{ marginRight: 8 }} />
              Material Information
            </Title>

            {request.materialDetails.map((material, index) => {
              // Function to dynamically get the item name from material details

              return (
                <div key={material.id}>
                  <hr style={{ border: "1px solid #d1d5db", margin: "16px 0" }} />
                  <Text mb={10}> <strong>Shipment ID</strong> : {request.shipmentId}</Text>
                  <Title order={5} style={{ color: "#4b5563" }}>
                    Product {index + 1}
                  </Title>
                  <SimpleGrid cols={2} spacing="sm">
                    <Text>
                      <strong>Name</strong>
                      <br /> {productName}
                    </Text>
                    <Text>
                      <strong>Type</strong>
                      <br /> {material.materialType || "N/A"}
                    </Text>
                    <Text>
                      <strong>Category</strong>
                      <br />{" "}
                      {material.perishableMaterialDetails?.perishableCategory ||
                        material.fragileMaterialDetails?.fragileCategory ||
                        material.solidMaterial?.solidCategory ||
                        material.liquidMaterial?.liquidCategory ||
                        material.chemicalMaterialDetails?.chemicalCategory ||
                        material.electronicsMaterialDetails?.electronicsCategory ||
                        "N/A"}
                    </Text>
                    <Text>
                      <strong>Weight</strong>
                      <br />{" "}
                      {material.materialWeight
                        ? `${material.materialWeight} ${material.unitOfMeasurement || ""}`
                        : "N/A"}
                    </Text>
                    <Text>
                      <strong>Packaging</strong>
                      <br /> {material.materialPackagingType || "N/A"}
                    </Text>
                    <Text>
                      <strong>Condition</strong>
                      <br /> {material.materialCondition || "N/A"}
                    </Text>
                    <Text>
                      <strong>Temp</strong>
                      <br /> {material.temperatureRequirements || "N/A"}
                    </Text>
                    <Text>
                      <strong>Hazardous</strong>
                      <br />
                      <Badge color={material.hazardousMaterial ? "red" : "green"} ml={4}>
                        {material.hazardousMaterial ? "Yes" : "No"}
                      </Badge>
                    </Text>
                    {material.fragileMaterialDetails?.materialSensitivity && (
                      <Text>
                        <strong>Sensitivity</strong>
                        <br /> {material.fragileMaterialDetails.materialSensitivity}
                      </Text>
                    )}
                    {material.fragileMaterialDetails?.breakageRiskLevel && (
                      <Text>
                        <strong>Breakage Risk</strong>
                        <br /> {material.fragileMaterialDetails.breakageRiskLevel}
                      </Text>
                    )}
                    {material.perishableMaterialDetails?.sensitivityLevel && (
                      <Text>
                        <strong>Sensitivity</strong>
                        <br /> {material.perishableMaterialDetails.sensitivityLevel}
                      </Text>
                    )}
                    {material.perishableMaterialDetails?.expirationDate && (
                      <Text>
                        <strong>Expiration Date</strong>
                        <br /> {material.perishableMaterialDetails.expirationDate}
                      </Text>
                    )}
                    {material.perishableMaterialDetails?.shelfLife && (
                      <Text>
                        <strong>ShelfLife</strong>
                        <br /> {material.perishableMaterialDetails.shelfLife} Days
                      </Text>
                    )}
                    {material.perishableMaterialDetails?.storageCondition && (
                      <Text>
                        <strong>Storage Condition</strong>
                        <br /> {material.perishableMaterialDetails.storageCondition} Days
                      </Text>
                    )}
                    {material.perishableMaterialDetails?.sensitivityLevel && (
                      <Text>
                        <strong>Sensitivity Level</strong>
                        <br /> {material.perishableMaterialDetails.sensitivityLevel} Days
                      </Text>
                    )}
                    {material.solidMaterial?.solidProperty && (
                      <Text>
                        <strong>Solid Property</strong>
                        <br /> {material.solidMaterial.solidProperty}
                      </Text>
                    )}

                    {material.solidMaterial?.physicalForm && (
                      <Text>
                        <strong>Physical Form</strong>
                        <br /> {material.solidMaterial.physicalForm}
                      </Text>
                    )}

                    {material.solidMaterial?.density && (
                      <Text>
                        <strong>Density</strong>
                        <br /> {material.solidMaterial.density}
                      </Text>
                    )}

                    {material.solidMaterial?.meltingPoint && (
                      <Text>
                        <strong>Melting Point</strong>
                        <br /> {material.solidMaterial.meltingPoint}
                      </Text>
                    )}

                    {material.solidMaterial?.boilingPoint && (
                      <Text>
                        <strong>Boiling Point</strong>
                        <br /> {material.solidMaterial.boilingPoint}
                      </Text>
                    )}

                    {material.solidMaterial?.hardnessLevel && (
                      <Text>
                        <strong>Hardness Level</strong>
                        <br /> {material.solidMaterial.hardnessLevel}
                      </Text>
                    )}

                    {material.solidMaterial?.electricalConductivity && (
                      <Text>
                        <strong>Electrical Conductivity</strong>
                        <br /> {material.solidMaterial.electricalConductivity}
                      </Text>
                    )}

                    {material.solidMaterial?.thermalConductivity && (
                      <Text>
                        <strong>Thermal Conductivity</strong>
                        <br /> {material.solidMaterial.thermalConductivity}
                      </Text>
                    )}

                    {material.solidMaterial?.magneticProperties && (
                      <Text>
                        <strong>Magnetic Properties</strong>
                        <br /> {material.solidMaterial.magneticProperties}
                      </Text>
                    )}

                    {material.solidMaterial?.corrosionResistance && (
                      <Text>
                        <strong>Corrosion Resistance</strong>
                        <br /> {material.solidMaterial.corrosionResistance}
                      </Text>
                    )}

                    {material.liquidMaterial?.viscosity && (
                      <Text>
                        <strong>Viscosity</strong>
                        <br /> {material.liquidMaterial.viscosity}
                      </Text>
                    )}

                    {material.liquidMaterial?.viscosityLevel && (
                      <Text>
                        <strong>Viscosity Level</strong>
                        <br /> {material.liquidMaterial.viscosityLevel}
                      </Text>
                    )}

                    {material.liquidMaterial?.density && (
                      <Text>
                        <strong>Density</strong>
                        <br /> {material.liquidMaterial.density}
                      </Text>
                    )}

                    {material.liquidMaterial?.boilingPoint && (
                      <Text>
                        <strong>Boiling Point</strong>
                        <br /> {material.liquidMaterial.boilingPoint}
                      </Text>
                    )}

                    {material.liquidMaterial?.flashPoint && (
                      <Text>
                        <strong>Flash Point</strong>
                        <br /> {material.liquidMaterial.flashPoint}
                      </Text>
                    )}

                    {material.liquidMaterial?.meltingFreezingPoint && (
                      <Text>
                        <strong>Melting/Freezing Point</strong>
                        <br /> {material.liquidMaterial.meltingFreezingPoint}
                      </Text>
                    )}

                    {material.liquidMaterial?.evaporationRate && (
                      <Text>
                        <strong>Evaporation Rate</strong>
                        <br /> {material.liquidMaterial.evaporationRate}
                      </Text>
                    )}

                    {material.liquidMaterial?.odorLevel && (
                      <Text>
                        <strong>Odor Level</strong>
                        <br /> {material.liquidMaterial.odorLevel}
                      </Text>
                    )}

                    {material.liquidMaterial?.liquidCategory && (
                      <Text>
                        <strong>Liquid Category</strong>
                        <br /> {material.liquidMaterial.liquidCategory}
                      </Text>
                    )}

                    {material.liquidMaterial?.phlevel && (
                      <Text>
                        <strong>pH Level</strong>
                        <br /> {material.liquidMaterial.phlevel}
                      </Text>
                    )}

                    {material.chemicalMaterialDetails?.chemicalProperty && (
                      <Text>
                        <strong>Chemical Property</strong>
                        <br /> {material.chemicalMaterialDetails.chemicalProperty}
                      </Text>
                    )}
                    {material.chemicalMaterialDetails?.casNumber && (
                      <Text>
                        <strong>Cas Number</strong>
                        <br /> {material.chemicalMaterialDetails.casNumber}
                      </Text>
                    )}
                    {material.chemicalMaterialDetails?.hazardClass && (
                      <Text>
                        <strong>Hazard Class</strong>
                        <br /> {material.chemicalMaterialDetails.hazardClass}
                      </Text>
                    )}
                    {material.chemicalMaterialDetails?.chemicalComposition && (
                      <Text>
                        <strong>Chemical Composition</strong>
                        <br /> {material.chemicalMaterialDetails.chemicalComposition}
                      </Text>
                    )}
                    {material.chemicalMaterialDetails?.physicalState && (
                      <Text>
                        <strong>Physical State</strong>
                        <br /> {material.chemicalMaterialDetails.physicalState}
                      </Text>
                    )}
                    {material.chemicalMaterialDetails?.purityLevel && (
                      <Text>
                        <strong>Purity Level</strong>
                        <br /> {material.chemicalMaterialDetails.purityLevel}
                      </Text>
                    )}
                    {material.chemicalMaterialDetails?.boilingPoint && (
                      <Text>
                        <strong>Boiling Point</strong>
                        <br /> {material.chemicalMaterialDetails.boilingPoint}
                      </Text>
                    )}

                    {material.chemicalMaterialDetails?.meltingPoint && (
                      <Text>
                        <strong>Melting Point</strong>
                        <br /> {material.chemicalMaterialDetails.meltingPoint}
                      </Text>
                    )}

                    {material.chemicalMaterialDetails?.density && (
                      <Text>
                        <strong>Density</strong>
                        <br /> {material.chemicalMaterialDetails.density}
                      </Text>
                    )}

                    {material.chemicalMaterialDetails?.flashPoint && (
                      <Text>
                        <strong>Flash Point</strong>
                        <br /> {material.chemicalMaterialDetails.flashPoint}
                      </Text>
                    )}

                    {material.chemicalMaterialDetails?.phvalue && (
                      <Text>
                        <strong>pH Value</strong>
                        <br /> {material.chemicalMaterialDetails.phvalue}
                      </Text>
                    )}

                    {material.electronicsMaterialDetails?.electronicsProperty && (
                      <Text>
                        <strong>Electronics Property</strong>
                        <br /> {material.electronicsMaterialDetails.electronicsProperty}
                      </Text>
                    )}

                    {material.electronicsMaterialDetails?.brandManufacturer && (
                      <Text>
                        <strong>Brand Manufacturer</strong>
                        <br /> {material.electronicsMaterialDetails.brandManufacturer}
                      </Text>
                    )}

                    {material.electronicsMaterialDetails?.modelNumber && (
                      <Text>
                        <strong>Model Number</strong>
                        <br /> {material.electronicsMaterialDetails.modelNumber}
                      </Text>
                    )}

                    {material.electronicsMaterialDetails?.serialNumber && (
                      <Text>
                        <strong>Serial Number</strong>
                        <br /> {material.electronicsMaterialDetails.serialNumber}
                      </Text>
                    )}

                    {material.electronicsMaterialDetails?.powerRequirement && (
                      <Text>
                        <strong>Power Requirement</strong>
                        <br /> {material.electronicsMaterialDetails.powerRequirement}
                      </Text>
                    )}

                    {material.electronicsMaterialDetails?.batteryType && (
                      <Text>
                        <strong>Battery Type</strong>
                        <br /> {material.electronicsMaterialDetails.batteryType}
                      </Text>
                    )}

                    {material.electronicsMaterialDetails?.batteryCapacity && (
                      <Text>
                        <strong>Battery Capacity</strong>
                        <br /> {material.electronicsMaterialDetails.batteryCapacity}
                      </Text>
                    )}

                    {material.safetyCertification && (
                      <Text>
                        <strong>Safety Certification</strong>
                        <br /> {material.safetyCertification}
                      </Text>
                    )}
                  </SimpleGrid>
                </div>
              );
            })}
          </Card>

          {/* Manager Details */}
          <Card withBorder p="md" mt="md">
            <Title order={4} style={{ marginBottom: 12 }}>
              <IconUser size={20} style={{ marginRight: 8 }} />
              Employee Details
            </Title>
            <SimpleGrid cols={2} spacing="sm">
              <Text>
                <strong>Name</strong>
                <br /> {request.managerName || "N/A"}
              </Text>
              <Text>
                <strong>Phone</strong>
                <br /> {request.managerPhoneNo || "N/A"}
              </Text>
              <Text>
                <strong>Email</strong>
                <br /> {request.managerEmail || "N/A"}
              </Text>
              <Text>
                <strong>Role</strong>
                <br /> {request.managerDesignation || "N/A"}
              </Text>
              <Text>
                <strong>Warehouse ID</strong>
                <br /> {request.warehouseId || "N/A"}
              </Text>
            </SimpleGrid>
          </Card>

          {/* Vehicle Details */}
          <Card withBorder p="md" mt="md">
            <Title order={4} style={{ marginBottom: 12 }}>
              <IconCar size={20} style={{ marginRight: 8 }} />
              Vehicle Details
            </Title>
            <SimpleGrid cols={2} spacing="sm">
              <Text>
                <strong>Vehicle Type</strong>
                <br /> {request.vehicleType || "N/A"}
              </Text>
              <Text>
                <strong>Vehicle Capacity</strong>
                <br /> {request.vehicleCapacity || "N/A"}
              </Text>
              <Text>
                <strong>Vehicle No.</strong>
                <br /> {request.vehicleRegistration || "N/A"}
              </Text>
              <Text>
                <strong>Vehicle Arrive Date</strong>
                <br /> {request.vehicleArriveTime || "N/A"}
              </Text>
              <Text>
                <strong>Driver’s Name</strong>
                <br /> {request.driverName || "N/A"}
              </Text>
              <Text>
                <strong>Driver’s Contact Number</strong>
                <br /> {request.driverContact || "N/A"}
              </Text>
              <Text>
                <strong>Pickup Date</strong>
                <br /> {request.expectedPickupDate || "N/A"}
              </Text>
              <Text>
                <strong>Delivery Date</strong>
                <br /> {request.expectedDeliveryDate || "N/A"}
              </Text>
            </SimpleGrid>
          </Card>

          {/* Action Buttons */}
          <Group position="right" mt="md">
            <Button onClick={() => window.history.back()}>Close</Button>
          </Group>
        </Stack>
      </Card>
    </Container>
  );
};

export default RequestStockDetails;